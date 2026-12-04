<script>
    import { goto } from "$app/navigation";
    import { browser } from "$app/env";

    let token = "";
    if (browser) {
        token = localStorage.getItem("token") ?? "";
        if (token == null || token == "") {
            goto("/");
        }
    }
</script>

<h1>Holas</h1>
