<script>
    import supabase from "../lib/supabase";
    import { onMount } from "svelte";
    import Alert from "./Alert.svelte";

    let email = $state("");
    let titulo = $state("");
    let texto = $state("");
    let alert = $state(false);

    onMount(async () => {
        const { data, error } = await supabase.auth.getUser();

        if (!error && data.user) {
            email = data.user.email ?? "";
        }
    });

    async function savePost() {
        const newPost = await supabase.from("posts").insert({
            titulo: titulo,
            texto: texto,
            email: email,
        });
        console.log(newPost.status);
        if (newPost.status == 201) {
            titulo = "";
            texto = "";
            alert = true;
        }
    }

    function cleanAlert() {
        alert = false;
    }
</script>


<div class="card border-0 shadow-sm mx-auto" style="max-width: 650px;">
    <div class="card-body p-4">
        <h4 class="fw-bold mb-1">Crear publicación</h4>
        <p class="text-secondary mb-4">Completa los datos de tu publicación.</p>

        <div class="mb-3">
            <label for="titulo" class="form-label fw-semibold"> Título </label>

            <input
                type="text"
                id="titulo"
                bind:value={titulo}
                placeholder="Escribe el título"
                autocomplete="off"
                class="form-control"
                onclick={cleanAlert}
            />
        </div>

        <div class="mb-4">
            <label for="texto" class="form-label fw-semibold">
                Contenido
            </label>

            <textarea
                id="texto"
                bind:value={texto}
                class="form-control"
                rows="5"
                placeholder="Escribe el contenido de tu publicación"></textarea>
        </div>

        <div class="d-flex">
            <button class="btn btn-primary w-100 px-4" onclick={savePost}>
                Guardar post
            </button>
        </div>
        {#if alert}
            <Alert />
        {/if}
    </div>
</div>
