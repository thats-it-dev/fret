import { html } from "https://kit.thatsit.app/lit.js";
import { DIFFICULTY_LEVELS } from "../difficulty.js";

export interface SettingsDialogProps {
	/** The currently selected difficulty level */
	level: number;
	/** Whether the user is left-handed */
	leftHanded: boolean;
	/** Daily goal in minutes */
	goalMin: number;
	/** Called when the level changes */
	onLevel: (level: number) => void;
	/** Called when the left-handed toggle changes */
	onLeftHanded: (leftHanded: boolean) => void;
	/** Called when the daily goal changes */
	onGoal: (goalMin: number) => void;
	/** Close callback (backdrop click); passes whether to keep open */
	onClose: (open: boolean) => void;
	/** Whether the sheet is open */
	open: boolean;
}

/** Settings sheet using the built-in kit `.form` and `.switch` patterns from `sharedStyles`. */
export function settingsDialog(p: SettingsDialogProps) {
	return html`
		<tk-sheet heading="Settings" .open=${p.open} @tk-close=${() => p.onClose(false)}>
			<div class="form">
				<label for="level">Level</label>
				<select id="level" @change=${(e: Event) => {
					const val = parseInt((e.target as HTMLSelectElement).value, 10);
					p.onLevel(val);
				}}>
					${DIFFICULTY_LEVELS.map((d) => html`<option value="${d.level}" ?selected=${d.level === p.level}>${d.name} (${d.bpm} bpm, position ${d.positionWidth})</option>`)}
				</select>
				<label id="lh-label">Left-handed</label>
				<button class="switch" role="switch" aria-checked="${String(p.leftHanded)}" aria-labelledby="lh-label" @click=${() => p.onLeftHanded(!p.leftHanded)}></button>
				<label for="goal">Daily goal (min)</label>
				<input id="goal" type="number" inputmode="numeric" min="0" max="240" step="5" .value=${String(p.goalMin)} @change=${(e: Event) => {
					const val = parseInt((e.target as HTMLInputElement).value, 10);
					if (!isNaN(val) && val >= 0) p.onGoal(val);
				}} />
			</div>
		</tk-sheet>
	`;
}

