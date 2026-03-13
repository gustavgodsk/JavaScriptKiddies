export function createMutation<TPayload, TResponse>(
    endpoint: string,
    method: 'POST' | 'PUT' | 'DELETE' | 'PATCH' = 'POST'
) {
    let isLoading = $state(false);
    let error = $state<string | null>(null);
    let data = $state<TResponse | null>(null);

    async function mutate(payload: TPayload): Promise<TResponse | null> {
        isLoading = true;
        error = null;

        try {
            const response = await fetch(endpoint, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                throw new Error(errData.message || errData.error || response.statusText);
            }

            data = await response.json();
            return data;
        } catch (err) {
            error = (err as Error).message;
            return null;
        } finally {
            isLoading = false;
        }
    }

    return {
        get isLoading() {
            return isLoading;
        },
        get error() {
            return error;
        },
        get data() {
            return data;
        },
        mutate
    };
}
