<script lang="ts">
    import { invalidateAll } from '$app/navigation';
    import LanguageForm from '$lib/components/admin/LanguageForm.svelte';
    import LanguageList from '$lib/components/admin/LanguageList.svelte';
    import * as Card from '$lib/components/ui/card';
    import type { AdminLanguageInput, Language } from '$lib/server/db/types';
    import { createMutation } from '$lib/utils/api.svelte';
    import type { LayoutData } from '../$types';

    interface Props {
        data: LayoutData;
    }

    let { data }: Props = $props();

    const saveLanguage = createMutation<{ language: AdminLanguageInput }, { language: Language }>(
        '/api/admin/language/save',
        'POST'
    );
    const deleteLanguage = createMutation<{ id: string }, { language: string }>(
        '/api/admin/language/delete',
        'POST'
    );

    let editingLanguage = $state<Language | null>(null);
    let deletingId = $state<string | null>(null);
    let showSuccess = $state(false);

    async function handleSaveLanguage(language: AdminLanguageInput) {
        const result = await saveLanguage.mutate({ language });
        if (!result) return;
        editingLanguage = null;
        showSuccess = true;
        await invalidateAll();
        setTimeout(() => {
            showSuccess = false;
        }, 2000);
    }

    async function handleDeleteLanguage(id: string) {
        deletingId = id;
        const result = await deleteLanguage.mutate({ id });
        deletingId = null;
        if (!result) return;
        if (editingLanguage?.id === id) {
            editingLanguage = null;
        }
        await invalidateAll();
    }

    function clearEditingLanguage() {
        editingLanguage = null;
    }
</script>

<div class="grid max-w-5xl gap-6 p-4">
    <Card.Root>
        <Card.Header>
            <Card.Title>{editingLanguage ? 'Edit language' : 'Add language'}</Card.Title>
            <Card.Description>Manage available programming languages for content.</Card.Description>
        </Card.Header>
        <Card.Content>
            <LanguageForm
                initialValue={editingLanguage}
                onSubmit={handleSaveLanguage}
                onCancelEdit={clearEditingLanguage}
            />
            <div class="mt-3 h-5">
                {#if saveLanguage.isLoading}
                    <p class="text-xs font-semibold tracking-wide text-zinc-500 uppercase">Saving…</p>
                {:else if saveLanguage.error}
                    <p class="text-xs font-semibold text-red-600">{saveLanguage.error}</p>
                {:else if deleteLanguage.error}
                    <p class="text-xs font-semibold text-red-600">{deleteLanguage.error}</p>
                {:else if showSuccess}
                    <p class="text-xs font-semibold text-green-600">Saved.</p>
                {/if}
            </div>
        </Card.Content>
    </Card.Root>

    <Card.Root>
        <Card.Header>
            <Card.Title>Existing languages</Card.Title>
        </Card.Header>
        <Card.Content>
            <LanguageList
                languages={data.languages}
                editingId={editingLanguage?.id ?? null}
                deletingId={deletingId}
                onEdit={(language) => (editingLanguage = language)}
                onDelete={handleDeleteLanguage}
            />
        </Card.Content>
    </Card.Root>
</div>
