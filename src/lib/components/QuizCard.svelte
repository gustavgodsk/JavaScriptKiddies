<script lang="ts">
    import type { QuizWithStats } from '$lib/server/db/types';
    import LanguageBadge from './LanguageBadge.svelte';
    import Pre from './Pre.svelte';
    import { Button } from './ui/button';
    import * as Card from './ui/card/index';

    interface Props {
        quiz: QuizWithStats;
        pre?: boolean;
    }
    let { quiz, pre = true }: Props = $props();
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>{quiz.title}</Card.Title>
        <Card.Description>{quiz.description}</Card.Description>
    </Card.Header>
    <Card.Content>
        <LanguageBadge language={quiz.language} />
        {#if pre}
            <Pre obj={quiz} />
        {/if}
    </Card.Content>
    <Card.Footer class="w-full">
        <Button variant="default" class="w-full" href="/quiz/{quiz.slug}">Go to quiz</Button>
    </Card.Footer>
</Card.Root>
