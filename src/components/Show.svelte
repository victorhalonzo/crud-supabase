<script>
    import supabase from "#lib/supabase.js";
    import { browser } from "$app/env";
    import { onMount } from "svelte";

    let email = $state("");
    let posts = $state([]);

    onMount(async () => {
        const { data: authData, error: authError } =
            await supabase.auth.getUser();

        if (authError || !authData.user) {
            return;
        }   

        email = authData.user.email ?? "";

        const { data: postsData, error: postsError } = await supabase
            .from("posts")
            .select("*")
            .eq("email", email)
            .order("id", { ascending: false });

        if (!postsError) {
            posts = postsData ?? [];
        } else {
            console.error(postsError);
        }
    });
</script>
