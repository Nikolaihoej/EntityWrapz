<template>
    <div class="container">
        <VueFlow class="vue-canvas" :nodes="nodes" :edges="edges" fit-view style="height: 600px;">
            <Background pattern-color="#aaa" :gap="16" />
            <template #node-default="props">
                <div class="entity-node">
                    <div class="entity-header">
                        <span class="entity-name">{{ props.data.name }}</span>
                        <span class="entity-type">{{ props.data.type }}</span>
                    </div>
                    <div class="entity-description">{{ props.data.description }}</div>
                    <div v-if="props.data.relations?.length" class="entity-relations">
                        <div class="relations-title"><strong>Relations:</strong></div>
                        <ul class="relations-list">
                            <li
                                v-for="rel in props.data.relations"
                                :key="rel.target + rel.relation"
                                class="relation-item"
                            >
                                <span class="relation-type">{{ rel.relation }}</span>
                                <span class="relation-arrow">→</span>
                                <span class="relation-target"><strong>{{ rel.target }}</strong></span>
                            </li>
                        </ul>
                    </div>
                </div>
            </template>
        </VueFlow>
    </div>
</template>

<script setup>
import '@vue-flow/core/dist/style.css';
import { VueFlow } from '@vue-flow/core';
import { Background } from '@vue-flow/background'
import { computed, watch, ref } from "vue";

const props = defineProps({
    entities: {
        type: Array,
        required: true,
    }
});

const nodes = ref([]);
const edges = ref([]);

watch(
    () => props.entities,
    (entities) => {
        if (!entities) {
            nodes.value = [];
            edges.value = [];
            return;
        }
        nodes.value = entities.map((entity, idx) => ({
            id: entity.name,
            position: {
                x: 100 + (idx % 5) * 250, // 5 nodes per row, 250px apart
                y: 100 + Math.floor(idx / 5) * 180 // 180px between rows
            },
            data: entity,
        }));

        edges.value = [];
        entities.forEach(entity => {
            if (entity.relations) {
                entity.relations.forEach(rel => {
                    edges.value.push({
                        id: `${entity.name}-${rel.target}-${rel.relation}`,
                        source: entity.name,
                        target: rel.target
                    });
                });
            }
        });
    },
    { immediate: true }
);
</script>

<style scoped>
/* Copy the relevant styles for .vue-canvas, .entity-node, etc. from EntityMapper.vue */
.vue-canvas
{   
    margin-top: 25px;
    border: 6px solid #111;
}
.entity-node {
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 1rem;
    padding: 16px 18px 14px 18px;
    min-width: 200px;
    max-width: 300px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
    display: flex;
    flex-direction: column;
    gap: 8px;
}
.entity-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 4px;
}
.entity-name {
    font-weight: bold;
    font-size: 1.1rem;
}
.entity-type {
    font-size: 0.9rem;
    color: #6b7280;
    background: #f3f4f6;
    border-radius: 0.5rem;
    padding: 2px 8px;
    margin-left: 8px;
}
.entity-description {
    font-size: 0.95rem;
    color: #444;
    margin-bottom: 6px;
}
.entity-relations {
    margin-top: 6px;
}
.relations-title {
    font-size: 0.95rem;
    margin-bottom: 2px;
}
.relations-list {
    list-style: none;
    padding: 0;
    margin: 0;
}
.relation-item {
    display: flex;
    align-items: center;
    font-size: 0.93rem;
    margin-bottom: 2px;
}
.relation-type {
    color: #7c3aed;
    margin-right: 4px;
}
.relation-arrow {
    margin: 0 4px;
    color: #a1a1aa;
}
.relation-target {
    color: #111;
}
</style>