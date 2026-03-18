<script lang="ts">
    import type { ClientQuestion } from '$lib/server/db/types';
    import DifficultyBadge from './DifficultyBadge.svelte';
    import LanguageBadge from './LanguageBadge.svelte';
    import { Button } from './ui/button';
    import * as Card from './ui/card';

    interface Props {
        question: ClientQuestion;
    }
    let { question }: Props = $props();
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>{question.title}</Card.Title>
        <DifficultyBadge difficulty={question.difficulty} />
        <Card.Description>{question.description}</Card.Description>
    </Card.Header>
    <Card.Content>
        <LanguageBadge language={question.language} />
    </Card.Content>
    <Card.Footer class="w-full">
        <Button variant="default" class="w-full" href="/questions/{question.slug}"
            >Go to question</Button
        >
    </Card.Footer>
</Card.Root>
