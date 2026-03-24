<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { dailySchema } from "@/schemas/daily";

const props = withDefaults(
  defineProps<{
    initialTitle?: string;
    initialNotes?: string | null;
    submitLabel: string;
    cancelLabel?: string;
    title: string;
    description: string;
    showCancel?: boolean;
  }>(),
  {
    initialTitle: "",
    initialNotes: "",
    cancelLabel: "Cancelar",
    showCancel: false,
  },
);

const emit = defineEmits<{
  submit: [payload: { title: string; notes?: string }];
  cancel: [];
}>();

const titleValue = ref(props.initialTitle);
const notesValue = ref(props.initialNotes);
const errorMessage = ref("");

watch(
  () => [props.initialTitle, props.initialNotes],
  ([nextTitle, nextNotes]) => {
    titleValue.value = nextTitle ?? "";
    notesValue.value = nextNotes ?? "";
    errorMessage.value = "";
  },
);

function handleSubmit() {
  const parsedInput = dailySchema.safeParse({
    title: titleValue.value,
    notes: notesValue.value,
  });

  if (!parsedInput.success) {
    errorMessage.value = parsedInput.error.issues[0]?.message ?? "Dados invalidos";
    return;
  }

  errorMessage.value = "";
  emit("submit", parsedInput.data);

  if (!props.showCancel) {
    titleValue.value = "";
    notesValue.value = "";
  }
}
</script>

<template>
  <section class="border-border bg-card rounded-md border p-4">
    <div class="mb-4 space-y-2">
      <h2 class="text-lg tracking-[0.18em] uppercase">{{ title }}</h2>
      <p class="text-muted-foreground text-sm">{{ description }}</p>
    </div>

    <div class="space-y-4">
      <div class="space-y-2">
        <label class="text-muted-foreground block text-xs tracking-[0.28em] uppercase">
          Titulo
        </label>
        <input
          v-model="titleValue"
          type="text"
          placeholder="Ex: revisar metas do dia"
          class="border-border bg-background focus:border-accent w-full rounded-md border px-4 py-3 text-sm transition outline-none"
        />
      </div>

      <div class="space-y-2">
        <label class="text-muted-foreground block text-xs tracking-[0.28em] uppercase">
          Notas
        </label>
        <textarea
          v-model="notesValue"
          rows="4"
          placeholder="Descricao opcional"
          class="border-border bg-background focus:border-accent w-full rounded-md border px-4 py-3 text-sm transition outline-none"
        />
      </div>

      <p v-if="errorMessage" class="text-destructive text-sm">{{ errorMessage }}</p>

      <div class="flex flex-wrap gap-2">
        <Button @click="handleSubmit">{{ submitLabel }}</Button>
        <Button v-if="showCancel" variant="outline" @click="emit('cancel')">
          {{ cancelLabel }}
        </Button>
      </div>
    </div>
  </section>
</template>
