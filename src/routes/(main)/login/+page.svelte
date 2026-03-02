<script lang="ts">
    import { enhance } from '$app/forms';
    import type { ActionData } from './$types';

    let { form }: { form: ActionData } = $props();

    let isLoading = $state(false);
</script>

<div class="login-wrapper">
    <main>
        <header>
            <h1>Database CMS</h1>
            <p>Enter administrative credentials</p>
        </header>

        <form
            method="POST"
            use:enhance={() => {
                isLoading = true;
                return async ({ update }) => {
                    // update() will handle the redirect or form data update
                    isLoading = false;
                    await update();
                };
            }}
        >
            {#if form?.message}
                <div class="error-toast" role="alert">
                    {form.message}
                </div>
            {/if}

            <div class="field">
                <label for="password">System Password</label>
                <input
                    type="password"
                    name="password"
                    id="password"
                    required
                    placeholder="••••••••"
                    disabled={isLoading}
                />
            </div>

            <button type="submit" disabled={isLoading}>
                {#if isLoading}
                    Authenticating...
                {:else}
                    Unlock CMS
                {/if}
            </button>
        </form>
    </main>
</div>
