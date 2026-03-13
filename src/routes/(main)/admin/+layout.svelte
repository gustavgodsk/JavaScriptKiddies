<script lang="ts">
    import SideMenu from '$lib/components/admin/SideMenu.svelte';

    let { children } = $props();

    const adminItems = [
        { page: 'quizzes', label: 'Quizzes', icon: '1' },
        { page: 'questions', label: 'Questions', icon: '2' },
        { page: 'languages', label: 'Languages', icon: '3' },
        { page: 'difficulties', label: 'Difficulties', icon: '4' }
    ];
</script>

<div class="flex">
    <SideMenu items={adminItems} title="Admin Panel" dir="/admin" />
    <main>
        {@render children()}
    </main>
</div>
