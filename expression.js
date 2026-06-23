/*
Fōrmulæ statistics package. Module for expression definition & visualization.
Copyright (C) 2015-2026 Laurence R. Ugalde

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/

"use strict";

export class StatisticsPackage extends Formulae.ExpressionPackage {};

const CONTENT_GAP_FRAC = 0.15;  // gap between delimiter and content, as fraction of fontSize
const ACCENT_H_FRAC    = 0.30;  // overbar region height as fraction of fontSize
const ACCENT_GAP       = 2;     // px gap between overbar and content
const LINE_THICK_FRAC  = 0.06;  // stroke width as fraction of fontSize
const PAREN_W          = 4;     // horizontal space allocated for drawParentheses (matches Expression.Function)

// ─── Statistics.ConditionalProbability  P(A|B) ───────────────────────────────

const ConditionalProbability = class extends Expression {
	getTag()               { return "Statistics.ConditionalProbability"; }
	getName()              { return StatisticsPackage.messages.nameConditionalProbability; }
	canHaveChildren(count) { return count === 2; }
	getChildName(index)    {
		return index === 0
			? StatisticsPackage.messages.childConditionalProbabilityEvent
			: StatisticsPackage.messages.childConditionalProbabilityCondition;
	}
	
	prepareDisplay(context) {
		const fontSize = context.fontInfo.size;
		const pW       = Math.ceil(context.measureText("P").width);
		const pipeW    = Math.ceil(context.measureText(" | ").width);
		
		let ch0 = this.children[0];
		let ch1 = this.children[1];
		ch0.prepareDisplay(context);
		ch1.prepareDisplay(context);
		
		this.horzBaseline = Math.max(ch0.horzBaseline, ch1.horzBaseline, Math.round(fontSize / 2));
		const contentH    = this.horzBaseline + Math.max(
			ch0.height - ch0.horzBaseline,
			ch1.height - ch1.horzBaseline,
			Math.round(fontSize / 2)
		);
		
		this.cpPW       = pW;
		this.cpPipeW    = pipeW;
		this.cpContentH = contentH;
		
		ch0.x = pW + 2 + PAREN_W;
		ch0.y = this.horzBaseline - ch0.horzBaseline;
		
		ch1.x = ch0.x + ch0.width + pipeW;
		ch1.y = this.horzBaseline - ch1.horzBaseline;
		
		this.width        = ch1.x + ch1.width + PAREN_W;
		this.height       = contentH;
		this.vertBaseline = Math.round(this.width / 2);
	}
	
	display(context, x, y) {
		const baseline = y + this.horzBaseline + Math.round(context.fontInfo.size / 2);
		
		super.drawText(context, "P", x, baseline);
		this.drawParentheses(context, x + this.cpPW + 2, y, this.cpContentH, true);
		
		let ch0 = this.children[0];
		ch0.display(context, x + ch0.x, y + ch0.y);
		
		super.drawText(context, " | ", x + ch0.x + ch0.width, baseline);
		
		let ch1 = this.children[1];
		ch1.display(context, x + ch1.x, y + ch1.y);
		
		this.drawParentheses(context, x + this.width, y, this.cpContentH, false);
	}
	
	moveTo(direction) {
		return direction === Expression.PREVIOUS
			? this.children[1].moveTo(direction)
			: this.children[0].moveTo(direction);
	}
	
	moveAcross(i, direction) {
		if (direction === Expression.NEXT     && i === 0) return this.children[1].moveTo(direction);
		if (direction === Expression.PREVIOUS && i === 1) return this.children[0].moveTo(direction);
		return this.moveOut(direction);
	}
};

// ─── Statistics.ExpectedValue  E[X] ─────────────────────────────────────────

const ExpectedValue = class extends Expression {
	getTag()               { return "Statistics.ExpectedValue"; }
	getName()              { return StatisticsPackage.messages.nameExpectedValue; }
	canHaveChildren(count) { return count === 1; }
	getChildName(index)    { return StatisticsPackage.messages.childExpectedValueExpression; }
	
	prepareDisplay(context) {
		const fontSize    = context.fontInfo.size;
		const gap         = Math.round(fontSize * CONTENT_GAP_FRAC);
		const labelW      = Math.ceil(context.measureText("E").width);
		const bracketTabW = Math.max(2, Math.round(fontSize * 0.12));
		const lineWidth   = Math.max(1, Math.round(fontSize * LINE_THICK_FRAC));
		
		let ch0 = this.children[0];
		ch0.prepareDisplay(context);
		
		this.horzBaseline = Math.max(ch0.horzBaseline, Math.round(fontSize / 2));
		const contentH    = this.horzBaseline + Math.max(ch0.height - ch0.horzBaseline, Math.round(fontSize / 2));
		
		this.evLabelW      = labelW;
		this.evBracketTabW = bracketTabW;
		this.evLineWidth   = lineWidth;
		this.evContentH    = contentH;
		this.evGap         = gap;
		
		ch0.x = labelW + bracketTabW + gap;
		ch0.y = this.horzBaseline - ch0.horzBaseline;
		
		this.width        = ch0.x + ch0.width + gap + bracketTabW;
		this.height       = contentH;
		this.vertBaseline = Math.round(this.width / 2);
	}
	
	display(context, x, y) {
		const lw = this.evLineWidth;
		const lx = x + this.evLabelW;
		const bt = this.evBracketTabW;
		const ch = this.evContentH;
		
		super.drawText(context, "E", x, y + this.horzBaseline + Math.round(context.fontInfo.size / 2));
		
		// Opening "["
		context.save();
		context.lineWidth = lw;
		context.beginPath();
		context.moveTo(lx + bt, y);
		context.lineTo(lx,      y);
		context.lineTo(lx,      y + ch);
		context.lineTo(lx + bt, y + ch);
		context.stroke();
		context.restore();
		
		const ch0 = this.children[0];
		ch0.display(context, x + ch0.x, y + ch0.y);
		
		// Closing "]"
		const rx = x + ch0.x + ch0.width + this.evGap;
		context.save();
		context.lineWidth = lw;
		context.beginPath();
		context.moveTo(rx,      y);
		context.lineTo(rx + bt, y);
		context.lineTo(rx + bt, y + ch);
		context.lineTo(rx,      y + ch);
		context.stroke();
		context.restore();
	}
	
	moveTo(direction)        { return this.children[0].moveTo(direction); }
	moveAcross(i, direction) { return this.moveOut(direction); }
};

// ─── Statistics.Mean  x̄ (overline over subexpression) ───────────────────────

const Mean = class extends Expression {
	getTag()               { return "Statistics.Mean"; }
	getName()              { return StatisticsPackage.messages.nameMean; }
	canHaveChildren(count) { return count === 1; }
	getChildName(i)        { return StatisticsPackage.messages.childMeanExpression; }
	
	prepareDisplay(context) {
		const fontSize  = context.fontInfo.size;
		const accentH   = Math.round(fontSize * ACCENT_H_FRAC);
		const lineWidth = Math.max(1, Math.round(fontSize * LINE_THICK_FRAC));
		
		const ch0 = this.children[0];
		ch0.prepareDisplay(context);
		
		this.mnAccentH   = accentH;
		this.mnLineWidth = lineWidth;
		
		ch0.x = 0;
		ch0.y = accentH + ACCENT_GAP;
		
		this.width        = ch0.width;
		this.height       = accentH + ACCENT_GAP + ch0.height;
		this.horzBaseline = accentH + ACCENT_GAP + ch0.horzBaseline;
		this.vertBaseline = Math.round(this.width / 2);
	}
	
	display(context, x, y) {
		const lineY = y + Math.round(this.mnAccentH / 2);
		context.save();
		context.lineWidth = this.mnLineWidth;
		context.beginPath();
		context.moveTo(x,              lineY);
		context.lineTo(x + this.width, lineY);
		context.stroke();
		context.restore();
		
		const ch0 = this.children[0];
		ch0.display(context, x + ch0.x, y + ch0.y);
	}
	
	moveTo(direction)        { return this.children[0].moveTo(direction); }
	moveAcross(i, direction) { return this.moveOut(direction); }
};

// ─── Registration ─────────────────────────────────────────────────────────────

StatisticsPackage.setExpressions = function(module) {
	// ── Function-notation expressions (Expression.Function base) ─────────────
	for (const [tag, mnemonic, nameKey, childKey] of [
		["Statistics.Probability",       "P",    "nameProbability",       "childProbabilityEvent"           ],
		["Statistics.Variance",          "Var",  "nameVariance",          "childVarianceExpression"         ],
		["Statistics.StandardDeviation", "σ",    "nameStandardDeviation", "childStandardDeviationExpression"],
		["Statistics.Median",            "med",  "nameMedian",            "childMedianExpression"           ],
		["Statistics.Mode",              "mode", "nameMode",              "childModeExpression"             ],
	]) {
		Formulae.setExpression(module, tag, {
			clazz:        Expression.Function,
			getTag:       () => tag,
			getName:      () => StatisticsPackage.messages[nameKey],
			getMnemonic:  () => mnemonic,
			getChildName: () => StatisticsPackage.messages[childKey],
		});
	}
	
	// ── Custom-rendered expressions ───────────────────────────────────────────
	Formulae.setExpression(module, "Statistics.ConditionalProbability", ConditionalProbability);
	Formulae.setExpression(module, "Statistics.ExpectedValue",          ExpectedValue);
	Formulae.setExpression(module, "Statistics.Mean",                   Mean);
};

