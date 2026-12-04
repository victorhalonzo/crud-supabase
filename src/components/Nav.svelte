<script>
    import supabase from "../lib/supabase";
    import { goto } from "$app/navigation";
    import { browser } from "$app/env";
    import { onMount } from "svelte";

    let token = $state("");
    let salir = $derived(token !== "");
    /* 
    if (browser) {
        token = localStorage.getItem("token") ?? "";
    } */

    onMount(() => {
        // Obtener sesión actual
        supabase.auth.getSession().then(({ data }) => {
            token = data.session?.access_token ?? "";
        });

        // Escuchar cambios de autenticación
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((event, session) => {
            token = session?.access_token ?? "";
        });

        return () => subscription.unsubscribe();
    });

    async function signOut() {
        salir = false;
        localStorage.removeItem("token");
        await supabase.auth.signOut();
        goto("/");
    }
</script>

<nav class="navbar bg-dark navbar-dark px-4 py-3">
    <div
        class="container-fluid d-flex justify-content-start align-items-center"
    >
        <a class="navbar-brand fs-4 fw-bold mb-0 me-4" href="/">
            CRUD Supabase
        </a>
        <div class="nav">
            {#if salir}
                <a class="nav-link active text-white" href="/home"> Home </a>
                <a class="nav-link text-white" href="/post"> Post </a>
                <a class="nav-link text-white" href="/" onclick={signOut}>
                    Salir
                </a>
            {/if}
        </div>
    </div>
</nav>
