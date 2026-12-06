import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { Button, Input, Tabs } from "@utp/ui";
import type { Goal, ProfileData, Sex } from "@utp/data";

const SEXES = ["male", "female"] as const satisfies readonly Sex[];
const GOALS = ["lose", "maintain", "gain"] as const satisfies readonly Goal[];
const HEIGHT_CM = { min: 100, max: 250 };
const WEIGHT_KG = { min: 30, max: 300 };
const LABEL = "font-mono text-xs uppercase tracking-wider text-muted";

interface ProfileFormProps {
  initial?: ProfileData;
  submitLabel: string;
  onSubmit: (data: ProfileData) => Promise<void>;
}

export function ProfileForm({
  initial,
  submitLabel,
  onSubmit,
}: ProfileFormProps) {
  const { t } = useTranslation();
  const [sex, setSex] = useState<Sex>(initial?.sex ?? "male");
  const [goal, setGoal] = useState<Goal>(initial?.goal ?? "maintain");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setSaving(true);
    try {
      await onSubmit({
        sex,
        goal,
        birthDate: String(form.get("birthDate")),
        heightCm: Number(form.get("heightCm")),
        weightKg: Number(form.get("weightKg")),
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={(event) => void handleSubmit(event)}
      className="flex flex-col gap-5"
    >
      <fieldset>
        <legend className={`${LABEL} mb-2`}>{t("profile.sex")}</legend>
        <Tabs
          items={SEXES.map((id) => ({ id, label: t(`profile.sexes.${id}`) }))}
          activeId={sex}
          onSelect={setSex}
        />
      </fieldset>

      <label className="flex flex-col gap-2">
        <span className={LABEL}>{t("profile.birthDate")}</span>
        <Input
          name="birthDate"
          type="date"
          required
          min="1900-01-01"
          defaultValue={initial?.birthDate}
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className={LABEL}>{t("profile.heightCm")}</span>
        <Input
          name="heightCm"
          type="number"
          inputMode="numeric"
          required
          step={1}
          {...HEIGHT_CM}
          defaultValue={initial?.heightCm}
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className={LABEL}>{t("profile.weightKg")}</span>
        <Input
          name="weightKg"
          type="number"
          inputMode="decimal"
          required
          step={0.1}
          {...WEIGHT_KG}
          defaultValue={initial?.weightKg}
        />
      </label>

      <fieldset>
        <legend className={`${LABEL} mb-2`}>{t("profile.goal")}</legend>
        <Tabs
          items={GOALS.map((id) => ({ id, label: t(`profile.goals.${id}`) }))}
          activeId={goal}
          onSelect={setGoal}
        />
      </fieldset>

      <Button type="submit" disabled={saving}>
        {submitLabel}
      </Button>
    </form>
  );
}
