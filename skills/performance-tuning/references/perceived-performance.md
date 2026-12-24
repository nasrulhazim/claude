# Perceived Performance

Making the wait feel shorter once the real work is as fast as it is going to get. None of this lowers
a server time, so report it separately from measured gains.

## Blurred Photo First

Send a tiny blurred copy inside the HTML, then swap in the real photo. Better than a grey box for
photos; keep skeletons for tables, cards and dashboards.

Spatie Media Library does this already. Responsive images include a blurred placeholder:

```php
$post->addMedia($file)->withResponsiveImages()->toMediaCollection('photos');
```

```blade
{{ $post->getFirstMedia('photos') }}
```

- Variants are generated on the queue, so a worker must be running.
- `responsive_images.use_tiny_placeholders` in `config/media-library.php` turns the placeholder on or off.
- Still set `width` and `height`. A blur that jumps when the photo lands is a layout shift.
- A blurred face or document can still identify someone. Use a flat colour for private images.

## Last Result First

Show the previous result immediately and refresh behind it.

**On the server:** `Cache::flexible()` serves the stale value and recalculates after the response is sent.

```php
// Fresh for 60 s. From 60 to 600 s: serve stale, refresh afterwards. After 600 s: the visitor waits
$stats = Cache::flexible("tenant:{$tenantId}:stats", [60, 600],
    fn () => $this->computeStats($tenantId));
```

**On the device (PWA or mobile app):** store the last screen and render it before the network answers.

| Rule | Why |
|---|---|
| Key the stored screen by user and tenant | A shared device must not open on someone else's data |
| Clear it on logout | Same reason. On the web, send `Clear-Site-Data: "cache", "storage"` on the logout response |
| Show when it was last updated | Old data that looks current is a wrong answer |
| Never store health, identity or payment screens | The copy outlives the session |

## Optimistic Updates

Change the screen now, tell the server after, undo it if the server refuses.

| Fine | Never |
|---|---|
| Like, favourite, follow | Payment, refund, payout |
| Read / unread, pin, archive | Approval, signature, submission |
| Reorder a list, tick a personal task | Stock, seat or ticket allocation |
| Toggle a display preference | Attendance or check-in used as a record |

The right-hand column must wait: a "done" that the server later rejects is a false record. Show
"Sending" there instead.

Send the **state the user wants**, never "toggle". A repeated toggle undoes itself; a repeated
`setLiked(true)` does nothing.

```php
#[Locked]
public string $postUuid;

#[Json]   // the promise rejects on failure, and the component does not re-render
public function setLiked(bool $liked): bool
{
    $post = Post::whereUuid($this->postUuid)->firstOrFail();
    $this->authorize('like', $post);

    $liked
        ? $post->likes()->firstOrCreate(['user_id' => auth()->id()])
        : $post->likes()->where('user_id', auth()->id())->delete();

    return $liked;
}
```

```blade
<div x-data="{
    liked: @js($liked),
    busy: false,
    failed: false,
    async toggle() {
        if (this.busy) return;
        const before = this.liked;
        this.busy = true;
        this.failed = false;
        this.liked = ! before;
        try {
            this.liked = await this.$wire.setLiked(! before);
        } catch (e) {
            this.liked = before;
            this.failed = true;
        } finally {
            this.busy = false;
        }
    },
}">
    <button type="button" x-on:click="toggle" x-bind:aria-pressed="liked.toString()">Like</button>
    <span x-show="failed" x-cloak role="status">Not saved. Try again.</span>
</div>
```

- `#[Json]` is Livewire 4. Back `firstOrCreate` with a unique index on `(post_id, user_id)`, or two
  requests at once create two rows.
- The `busy` guard matters: `#[Json]` actions run in parallel, so a fast double tap could land out of order.

```php
it('is safe to send twice', function () {
    $post = Post::factory()->create();

    Livewire::actingAs(User::factory()->create())
        ->test(LikeButton::class, ['postUuid' => $post->uuid])
        ->call('setLiked', true)
        ->call('setLiked', true);

    expect($post->likes()->count())->toBe(1);
});
```

### Offline queue

Give every queued action an idempotency key made on the device, replay in order, and show "Pending" until
the server confirms. The server returns the first result for a key it has already seen.

## Upload While They Type

Start the upload when the file is chosen, so most of the wait is over by the time they press Save.

- Livewire does this already: a file input with `wire:model` uploads on selection. Put the file field
  **first** in the form, and show progress.
- Abandoned files: Livewire cleans its temporary directory on local disks. **On S3 it does not.** Run
  `php artisan livewire:configure-s3-upload-cleanup` once per bucket.
- Keep Save usable while the upload runs, and say what it is waiting for.
- Validate again on save. The early upload is not the submission.

## Check It

- [ ] Real timings were measured and improved first; this is reported as perceived, not faster
- [ ] Throttled to Slow 4G, something useful shows in under a second
- [ ] With the network off, an optimistic action undoes itself and says so
- [ ] After logout, the Back button and a cold start show nothing from the last user
- [ ] Nothing on the "Never" list is optimistic
