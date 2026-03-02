<script lang="ts">
    import SideMenu from '$lib/components/SideMenu.svelte';
    import QuestionForm from '$lib/components/admin/QuestionForm.svelte';
    import QuestionList from '$lib/components/admin/QuestionList.svelte';

    import type { AdminInfo } from './proxy+page.server';

    interface Props {
        data: AdminInfo;
    }

    let { data }: Props = $props();
    let currentTab = $state('question'); // Changed default to question for testing

    const adminItems = [
        { id: 'quiz', label: 'Quizzes', icon: '1' },
        { id: 'question', label: 'Questions', icon: '2' },
        { id: 'languages', label: 'Languages', icon: '3' },
        { id: 'difficulties', label: 'Difficulties', icon: '4' }
    ];
</script>

<div class="flex h-screen w-screen overflow-hidden bg-zinc-50 dark:bg-zinc-900">
    <SideMenu items={adminItems} bind:activeId={currentTab} title="Admin Panel" />

    <main class="flex-1 overflow-y-auto">
        <div class="p-6 lg:p-10">
            <header class="mb-8">
                <h1 class="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                    {adminItems.find((i) => i.id === currentTab)?.label}
                </h1>
                <p class="text-zinc-500">{data.quizzes[0]?.title ?? 'No Active Quiz'}</p>
            </header>

            <div class="flex flex-col gap-8">
                {#if currentTab === 'question'}
                    <div class="animate-in fade-in slide-in-from-bottom-2 w-full rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 duration-500">
                        <div class="mb-6">
                            <h2 class="text-xl font-bold text-zinc-900 dark:text-white">Create New Question</h2>
                            <p class="text-sm text-zinc-500">Fill in the fields below to add a question.</p>
                        </div>
                        <QuestionForm />
                    </div>

                    <div class="w-full rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                        <h2 class="mb-4 text-xl font-bold text-zinc-900 dark:text-white">Existing Questions</h2>
                        <QuestionList questions={data.questions} />
                    </div>

                {:else if currentTab === 'quiz'}
                    <p class="text-zinc-500">Quiz Management View...</p>
                {:else}
                    <p class="text-zinc-500">Loading balls...</p>
                {/if}
            </div>
        </div>
    </main>
</div>