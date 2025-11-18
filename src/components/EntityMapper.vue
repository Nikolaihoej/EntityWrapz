<template>
    <div class="container">
        <div class="d-flex flex-column justify-content-center align-items-center">
            <h1 class="text-2xl font-bold mb-4">Entity Map Generator</h1>
            <div class="entityMapper-input-row w-100 mt-4">
                <textarea
                    v-model="inputText"
                    placeholder="Skriv noget tekst her..."
                    class="entityMapper-textarea"
                    rows="3"
                ></textarea>
                <button
                    @click="generateMap"
                    class="entityMapper-send-btn"
                    :disabled="loading"
                >
                    {{ loading ? "..." : "Send" }}
                </button>
            </div>
        </div>
    </div>
    <div v-if="parsed && parsed.entities">
        <EntityGraph :entities="parsed.entities" />
    </div>
</template>

<script setup>
import { ref } from "vue";
import EntityGraph from "./EntityGraph.vue";

const inputText = ref("");
const result = ref("");
const parsed = ref(null);
const loading = ref(false);

const generateMap = async () => {
    if (!inputText.value.trim()) return alert("Skriv noget tekst først!");
    loading.value = true;
    result.value = "";

    try {
        const res = await fetch("/.netlify/functions/entity-map", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: inputText.value }),
        });

        const data = await res.json();
        result.value = JSON.stringify(data, null, 2);

        // prøv at parse
        parsed.value = data;
    } catch (err) {
        result.value = "❌ Fejl: " + err.message;
        parsed.value = null;
    } finally {
        loading.value = false;
    }
};
</script>

<style scoped>
/* Keep only the styles relevant to the input UI */
.entityMapper-input-row {
    display: flex;
    align-items: flex-end;
    width: 100%;
    max-width: 600px;
    gap: 0.5rem;
}

.entityMapper-textarea {
    flex: 1;
    border-radius: 1.5rem;
    border: 1px solid #d1d5db;
    padding: 0.75rem 1rem;
    font-size: 1rem;
    resize: none;
    min-height: 48px;
    background: #f7f7f8;
    outline: none;
    transition: border-color 0.2s;
}
.entityMapper-textarea:focus {
    border-color: #8b5cf6;
    background: #fff;
}

.entityMapper-send-btn {
    border: none;
    background: #8b5cf6;
    color: #fff;
    border-radius: 1.5rem;
    padding: 0.75rem 1.5rem;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s;
    min-width: 80px;
}
.entityMapper-send-btn:disabled {
    background: #d1d5db;
    cursor: not-allowed;
}
.entityMapper-send-btn:not(:disabled):hover {
    background: #7c3aed;
}
</style>