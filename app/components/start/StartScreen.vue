<script setup lang="ts">
import { Button } from "@/components/ui/button";
import type { AvatarType } from "@/types/entities";

const props = defineProps<{
  hasSavedGame: boolean;
}>();

const emit = defineEmits<{
  start: [payload: { name: string; avatarType: AvatarType }];
  continue: [];
}>();

const name = ref("");
const avatarType = ref<AvatarType | null>(null);

const canStart = computed(() => name.value.trim().length > 0 && avatarType.value !== null);
const primaryLabel = computed(() => (props.hasSavedGame ? "Novo jogo" : "Comecar a jogar"));

function handleStart() {
  if (!canStart.value || !avatarType.value) {
    return;
  }

  emit("start", {
    name: name.value.trim(),
    avatarType: avatarType.value,
  });
}
</script>

<template>
  <section class="border-border bg-card scanlines rounded-md border p-6">
    <div class="space-y-3">
      <p class="text-accent text-xs tracking-[0.35em] uppercase">Habitica Local MVP</p>
      <h1 class="text-3xl tracking-[0.2em] uppercase sm:text-4xl">Tela Inicial</h1>
      <p class="text-muted-foreground max-w-2xl text-sm">
        Escolha um nome, selecione um avatar e entre no jogo com o fluxo minimo do MVP.
      </p>
    </div>

    <div class="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div class="space-y-5">
        <div class="space-y-2">
          <label class="text-muted-foreground block text-xs tracking-[0.28em] uppercase">
            Nome do jogador
          </label>
          <input
            v-model="name"
            type="text"
            placeholder="Digite seu nome"
            class="border-border bg-background focus:border-accent w-full rounded-md border px-4 py-3 text-sm transition outline-none"
          />
        </div>

        <div class="space-y-3">
          <p class="text-muted-foreground text-xs tracking-[0.28em] uppercase">Avatar</p>

          <div class="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              class="border-border bg-background rounded-md border p-4 text-left transition"
              :class="avatarType === 'female' ? 'border-secondary text-secondary' : ''"
              @click="avatarType = 'female'"
            >
              <p class="text-sm tracking-[0.16em] uppercase">Feminino</p>
              <p class="text-muted-foreground mt-2 text-xs">Perfil inicial simples do MVP.</p>
            </button>

            <button
              type="button"
              class="border-border bg-background rounded-md border p-4 text-left transition"
              :class="avatarType === 'male' ? 'border-primary text-primary' : ''"
              @click="avatarType = 'male'"
            >
              <p class="text-sm tracking-[0.16em] uppercase">Masculino</p>
              <p class="text-muted-foreground mt-2 text-xs">Perfil inicial simples do MVP.</p>
            </button>
          </div>
        </div>

        <div class="flex flex-wrap gap-2">
          <Button :disabled="!canStart" @click="handleStart">{{ primaryLabel }}</Button>
          <Button v-if="hasSavedGame" variant="outline" @click="emit('continue')">
            Continuar jogo
          </Button>
        </div>
      </div>

      <div class="border-border bg-background/70 rounded-md border p-5">
        <p class="text-muted-foreground text-xs tracking-[0.28em] uppercase">Fluxo</p>
        <div class="mt-4 space-y-3 text-sm">
          <p>1. Preencha o nome do jogador.</p>
          <p>2. Escolha avatar feminino ou masculino.</p>
          <p>3. Inicie um novo jogo ou continue o save existente.</p>
        </div>
      </div>
    </div>
  </section>
</template>
