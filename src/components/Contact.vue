<script setup>
import { ref, reactive } from "vue";
import AppIcon from "./AppIcon.vue";
import D from "../data.js";

const props = defineProps({ showToast: Function });

const form = reactive({ name: "", email: "", message: "" });
const errors = ref({});
const status = ref("");
const sending = ref(false);

function validate() {
  const e = {};
  if (!form.name.trim()) e.name = "Required";
  if (!form.email.trim()) {
    e.email = "Required";
  } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
    e.email = "Invalid email";
  }
  if (!form.message.trim() || form.message.length < 10) {
    e.message = "Tell me a bit more (10+ chars)";
  }
  errors.value = e;
  return Object.keys(e).length === 0;
}

async function submit(ev) {
  ev.preventDefault();
  if (!validate()) return;
  sending.value = true;
  try {
    const res = await fetch("https://formspree.io/f/xdablvoo", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        message: form.message,
      }),
    });
    if (res.ok) {
      status.value = "success";
      form.name = "";
      form.email = "";
      form.message = "";
    } else {
      status.value = "error";
    }
  } catch {
    status.value = "error";
  } finally {
    sending.value = false;
    setTimeout(() => {
      status.value = "";
    }, 5000);
  }
}

function copy(text) {
  navigator.clipboard
    ?.writeText(text)
    .then(() => props.showToast("Copied: " + text));
}
</script>

<template>
  <section class="container" id="contact">
    <div class="section-head reveal">
      <div>
        <div class="section-num">08 – Contact</div>
        <h2 style="margin-top: 12px">
          Let's build something fast.<br />
          <span style="color: var(--fg-muted); font-weight: 500"
            >Open to frontend roles, contract or full-time.</span
          >
        </h2>
      </div>
    </div>
    <div class="contact-grid">
      <form class="contact-card glass reveal" @submit="submit" novalidate>
        <div class="form-grid">
          <div class="row">
            <div :class="['field', errors.name && 'error']">
              <label for="f-name">Name</label>
              <input
                id="f-name"
                type="text"
                v-model="form.name"
                placeholder="Jane Doe"
              />
              <span v-if="errors.name" class="err-msg">{{ errors.name }}</span>
            </div>
            <div :class="['field', errors.email && 'error']">
              <label for="f-email">Email</label>
              <input
                id="f-email"
                type="email"
                v-model="form.email"
                placeholder="jane@company.com"
              />
              <span v-if="errors.email" class="err-msg">{{
                errors.email
              }}</span>
            </div>
          </div>
          <div :class="['field', errors.message && 'error']">
            <label for="f-msg">Message</label>
            <textarea
              id="f-msg"
              v-model="form.message"
              placeholder="What are you building? Timeline? Stack?"
            />
            <span v-if="errors.message" class="err-msg">{{
              errors.message
            }}</span>
          </div>
          <div
            style="
              display: flex;
              justify-content: space-between;
              align-items: center;
              margin-top: 6px;
              gap: 12px;
              flex-wrap: wrap;
            "
          >
            <div
              v-if="status === 'success'"
              class="form-status"
              style="color: var(--accent)"
            >
              Sent — I'll reply within 1–2 days.
            </div>
            <div
              v-else-if="status === 'error'"
              class="form-status"
              style="color: #f87171"
            >
              Something went wrong. Try emailing directly.
            </div>
            <div v-else class="form-status" style="color: var(--fg-dim)">
              I read every message.
            </div>
            <button type="submit" class="btn btn-primary" :disabled="sending">
              {{ sending ? "Sending…" : "Send message" }}
              <AppIcon name="arrow" class="arrow" />
            </button>
          </div>
        </div>
      </form>

      <aside class="contact-card glass reveal d2">
        <div class="section-num">Direct</div>
        <div class="contact-row" style="margin-top: 14px">
          <div>
            <div class="label">Email</div>
            <div class="value" style="margin-top: 6px">
              <AppIcon name="mail" /> &nbsp;{{ D.person.email }}
            </div>
          </div>
          <button class="copy" @click="copy(D.person.email)">
            <AppIcon name="copy" /> &nbsp;Copy
          </button>
        </div>
        <div class="contact-row">
          <div>
            <div class="label">Phone</div>
            <div class="value" style="margin-top: 6px">
              <AppIcon name="phone" /> &nbsp;{{ D.person.phone }}
            </div>
          </div>
          <button class="copy" @click="copy(D.person.phone)">
            <AppIcon name="copy" /> &nbsp;Copy
          </button>
        </div>
        <div class="contact-row">
          <div>
            <div class="label">Handle</div>
            <div class="value" style="margin-top: 6px">
              {{ D.person.handle }}
            </div>
          </div>
          <span class="chip handle-chip">@github · @linkedin</span>
        </div>
        <div class="contact-row">
          <div>
            <div class="label">Location</div>
            <div class="value" style="margin-top: 6px">
              {{ D.person.location }}
            </div>
          </div>
          <span class="chip solid">Available</span>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.handle-chip {
  white-space: nowrap;
  flex-shrink: 0;
}
</style>
