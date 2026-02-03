<script setup lang="ts">
import { useAuthStore, type AccountType } from './stores/authStore';
import { Plus, Delete, QuestionFilled } from '@element-plus/icons-vue';

const store = useAuthStore();

// Валидация
const isInvalid = (val: string | null, max: number, required = true) => {
  if (required && (!val || val.trim() === '')) return true;
  if (val && val.length > max) return true;
  return false;
};
</script>

<template>
    <div class="container">
        <div class="header">
            <h1>Учетные записи</h1>
            <el-button :icon="Plus" @click="store.addAccount" circle />
        </div>

        <div class="hint">
            <el-icon><QuestionFilled /></el-icon>
            <span>Метки вводятся через символом ";". Максимум 50 символов на строку.</span>
        </div>

        <div v-for="acc in store.accounts" :key="acc.id" class="account-row">
            <!-- Метка -->
            <div class="field">
                <label v-if="acc === store.accounts[0]">Метки</label>
                <el-input
                        v-model="acc.rawLabels"
                        placeholder="Метка 1; Метка 2"
                        maxlength="50"
                        @blur="store.updateAccount(acc.id, { rawLabels: acc.rawLabels })"
                />
            </div>

            <!-- Тип -->
            <div class="field">
                <label v-if="acc === store.accounts[0]">Тип записи</label>
                <el-select
                        v-model="acc.type"
                        @change="store.updateAccount(acc.id, { type: $event as AccountType })"
                >
                    <el-option label="LDAP" value="LDAP" />
                    <el-option label="Локальная" value="Local" />
                </el-select>
            </div>

            <!-- Логин -->
            <div class="field">
                <label v-if="acc === store.accounts[0]">Логин</label>
                <el-input
                        v-model="acc.login"
                        maxlength="100"
                        :class="{ 'is-error': isInvalid(acc.login, 100) }"
                        @blur="store.updateAccount(acc.id, { login: acc.login })"
                />
            </div>

            <!-- Пароль -->
            <div class="field" v-if="acc.type === 'Local'">
                <label v-if="acc === store.accounts[0]">Пароль</label>
                <el-input
                        v-model="acc.password"
                        type="password"
                        show-password
                        maxlength="100"
                        :class="{ 'is-error': isInvalid(acc.password, 100) }"
                        @blur="store.updateAccount(acc.id, { password: acc.password })"
                />
            </div>

            <!-- Удаление -->
            <div class="field delete-btn">
                <el-button :icon="Delete" @click="store.removeAccount(acc.id)" type="danger" plain />
            </div>
        </div>
    </div>
</template>

<style scoped>
.container { padding: 20px; max-width: 1000px; margin: 0 auto; font-family: sans-serif; }
.header { display: flex; align-items: center; gap: 15px; margin-bottom: 10px; }
.hint { display: flex; align-items: center; gap: 8px; color: #666; font-size: 14px; margin-bottom: 25px; background: #f9f9f9; padding: 10px; border-radius: 4px; }
.account-row { display: flex; gap: 15px; margin-bottom: 15px; align-items: flex-end; }
.field { display: flex; flex-direction: column; gap: 5px; flex: 1; }
.field label { font-size: 12px; color: #999; font-weight: bold; }
.delete-btn { flex: 0; }
.is-error :deep(.el-input__wrapper) { box-shadow: 0 0 0 1px #f56c6c inset !important; }
</style>