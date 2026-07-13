/*
Fōrmulæ statistics package. Module for edition.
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

export class StatisticsPackage extends Formulae.EditionPackage {};

StatisticsPackage.setEditions = function() {
	// ─── Probability ──────────────────────────────────────────────────────────
	Formulae.addEdition(this.messages.pathProbability, Formulae.icon("Statistics.Probability",            1), this.messages.leafProbability,            () => Expression.wrapperEdition("Statistics.Probability"));
	Formulae.addEdition(this.messages.pathProbability, Formulae.icon("Statistics.ConditionalProbability", 2), this.messages.leafConditionalProbability, () => Expression.multipleEdition("Statistics.ConditionalProbability", 2, 0));

	// ─── Random variable ──────────────────────────────────────────────────────
	Formulae.addEdition(this.messages.pathRandomVariable, Formulae.icon("Statistics.ExpectedValue",     1), this.messages.leafExpectedValue,     () => Expression.wrapperEdition("Statistics.ExpectedValue"));
	Formulae.addEdition(this.messages.pathRandomVariable, Formulae.icon("Statistics.Variance",          1), this.messages.leafVariance,          () => Expression.wrapperEdition("Statistics.Variance"));
	Formulae.addEdition(this.messages.pathRandomVariable, Formulae.icon("Statistics.StandardDeviation", 1), this.messages.leafStandardDeviation, () => Expression.wrapperEdition("Statistics.StandardDeviation"));

	// ─── Descriptive ──────────────────────────────────────────────────────────
	Formulae.addEdition(this.messages.pathDescriptive, Formulae.icon("Statistics.Mean",   1), this.messages.leafMean,   () => Expression.wrapperEdition("Statistics.Mean"));
	Formulae.addEdition(this.messages.pathDescriptive, Formulae.icon("Statistics.Median", 1), this.messages.leafMedian, () => Expression.wrapperEdition("Statistics.Median"));
	Formulae.addEdition(this.messages.pathDescriptive, Formulae.icon("Statistics.Mode",   1), this.messages.leafMode,   () => Expression.wrapperEdition("Statistics.Mode"));
};

StatisticsPackage.setActions = function() {};

