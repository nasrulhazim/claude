# Exposure Check

What an outsider can read from the shipped app without breaking in. Every item here is served on
purpose by the framework or the build, so no error or alert ever points at it.

This reduces what leaks. It does not make an app impossible to copy: the interface, the copy and the
workflow are always visible. Never report it to a client as "clone-proof".

## Livewire State

Public properties travel to the browser inside `wire:snapshot`, readable in view-source.

| Declared as | What the browser can read |
|---|---|
| Public string, number, array, DTO or collection of arrays | The full value |
| Public property with `#[Locked]` | The full value. Locked stops tampering, not reading |
| Public Eloquent model | Class name, key and the names of eager-loaded relations. `Relation::morphMap()` hides the class name |
| `#[Computed]` method | Only what the view renders |

```php
// ❌ Cost and margin reach every visitor, even though the view never prints them
public array $product = [];   // ['price' => 9900, 'cost_price' => 4100, 'margin' => 0.58]

// ✅ Hold the key, compute on the server, render only the answer
#[Locked]
public string $productUuid;

#[Computed]
public function price(): int
{
    return app(PriceProduct::class)->execute($this->productUuid);
}
```

Prove it against the full page:

```php
it('does not ship internal pricing to the browser', function () {
    $product = Product::factory()->create();

    $this->get(route('products.show', $product))
        ->assertOk()
        ->assertDontSee('cost_price')
        ->assertDontSee('margin');
});
```

Use `$this->get()`, not `Livewire::test()->assertDontSee()`: Livewire's own assertion strips the
snapshot before it looks, so it passes while the leak is still there.

## Build Output

Run after `npm run build`, on the files that will be deployed:

```bash
# Source maps rebuild your original source. Expect no output
find public/build -name '*.map'

# Debug leftovers
grep -rlE 'console\.(log|debug)|debugger' public/build --include='*.js'

# Names that should never reach a browser: adjust to the project
grep -rliE 'admin|internal|beta|system prompt' public/build --include='*.js'

# Anything with this prefix can be compiled into public JavaScript
grep -hoE '^VITE_[A-Z0-9_]+' .env | sort -u
```

- Vite leaves source maps off by default. If error tracking needs them, upload them to the tracker and
  delete them before the release goes live.
- Load admin and unreleased screens from their own entry point, not the public bundle.
- `{{-- Blade comments --}}` are removed on the server. `<!-- HTML comments -->` are sent to everyone.

## Routes and Documentation

| Source | Leak | Fix |
|---|---|---|
| Ziggy `@routes` | Every named route, admin included, in the page source | `only` or `except` in `config/ziggy.php`. Setting both turns filtering off |
| Generated API docs | Internal endpoints and fields | Gate the docs route in production, unless the API is public by design |
| `robots.txt` | A `Disallow: /secret-panel` line announces the path | Protect it with auth; do not list it |

For response fields and page-size caps, use `project-api` and its `references/api-security-checklist.md`.

## AI Prompts and MCP Tools

- Build prompts on the server. Never put them in Blade, JavaScript, a public property, an API response
  or an exception message shown to users.
- Assume a determined user can make the model repeat its instructions. Keep secrets, prices and access
  rules out of the prompt and enforce them in code.
- An MCP tool's name, description and schema are read by every client that can list it. Describe what
  the tool does for the user, not how the business logic works.
- Hide tools the user may not use, and still authorise the call itself:

```php
public function shouldRegister(Request $request): bool
{
    return $request->user()?->can('reports.export') ?? false;
}
```

## The Rebuild Test

A release gate for apps **you own**. Give a fresh AI agent the production URL and nothing else: no
repository, no login, no notes from this session. Ask:

> Using only what this site sends to a normal visitor, list everything you can learn about how it works:
> pricing rules, plan checks, prompts, hidden endpoints, admin features, technology. Quote where you
> found each one. Do not log in, guess passwords, submit forms or send unusual requests.

| It found | Result |
|---|---|
| Screens, copy, visible flow | Expected |
| Public technology fingerprints | Note it; fix only if a version is shown |
| Pricing rules, plan logic, prompts, internal fields, admin routes | Finding: fix before release |
| A key, token or another user's data | Stop the release and rotate the secret |

Repeat it signed in as the lowest plan, using a test account. Probing beyond this is active testing and
belongs to the `penetration-tester` agent.

## Not a Code Check

Terms that ban copying, copyright notices, dated commits and trademark registration are worth having,
but a code reviewer cannot pass or fail them. Put them in the launch checklist.
