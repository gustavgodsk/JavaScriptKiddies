<script lang="ts">
    import { enhance } from '$app/forms';
    import type { ActionData } from './$types';

    let { form }: { form: ActionData } = $props();

    let val: string | undefined = $state();

    let isLoading = $state(false);
</script>

<form
    method="POST"
    use:enhance={() => {
        isLoading = true;
        val = '';
        return async ({ update }) => {
            isLoading = false;
            await update();
        };
    }}
>
    {#if form?.message}
        <p class="text-red-500">
            {form.message}
        </p>
    {/if}

    <div>
        <label for="password">System Password</label>
        <input
            bind:value={val}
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
