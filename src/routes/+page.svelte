<script>
    import supabase from "../lib/supabase";
    import { goto } from "$app/navigation";
    import { browser } from "$app/env";

    let email = $state("");
    let password = $state("");
    let token = "";
    if (browser) {
        token = localStorage.getItem("token") ?? "";
        if (token != null && token != "") {
            goto("/home");
        }
    }

    async function registrar() {
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password,
        });

        console.log(data.user);
    }

    async function login() {
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password,
        });
        if (data.user?.role == "authenticated") {
            console.log(data.session?.access_token);
            localStorage.setItem("token", data.session?.access_token ?? "");
            goto("/home");
        }
    }
</script>

<div
    class="container min-vh-100 d-flex justify-content-center align-items-center"
>
    <div class="card shadow-sm border-0" style="width: 100%; max-width: 400px;">
        <div class="card-body p-4">
            <h5 class="card-title text-center mb-4">Iniciar sesión</h5>

            <div class="mb-3">
                <label for="email" class="form-label">
                    Correo electrónico
                </label>
                <input
                    type="email"
                    class="form-control"
                    id="email"
                    placeholder="name@example.com"
                    bind:value={email}
                />
            </div>

            <div class="mb-4">
                <label for="password" class="form-label"> Contraseña </label>
                <input
                    type="password"
                    class="form-control"
                    id="password"
                    placeholder="Ingresa tu contraseña"
                    bind:value={password}
                />
            </div>

            <div class="d-grid gap-2">
                <button class="btn btn-primary" onclick={login}>
                    Iniciar sesión
                </button>

                <button class="btn btn-outline-secondary" onclick={registrar}>
                    Crear una cuenta
                </button>
            </div>
        </div>
    </div>
</div>
