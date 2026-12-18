---
id: "dm1-notes-mcs-mit-c0303-q031"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 31
question_label: "8.31"
points: null
language: "en"
topics:
  - "sets"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 337 / book p. 329)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Describe which of the following twelve sets have bijections between them, with brief explanations.

$\mathbb{Z}$ (integers); $\mathbb{R}$ (real numbers); $\mathbb{C}$ (complex numbers); $\mathbb{Q}$ (rational numbers); $\operatorname{pow}(\mathbb{Z})$ (all subsets of integers); $\operatorname{pow}(\emptyset)$; $\operatorname{pow}(\operatorname{pow}(\emptyset))$; $\{0,1\}^{*}$ (finite binary sequences); $\{0,1\}^{\omega}$ (infinite binary sequences) $\{T, F\}$ (truth values) $\operatorname{pow}(\{T, F\})$; $\operatorname{pow}(\{0,1\}^{\omega})$

## Hint

Sort the twelve sets into cardinality classes: finite sets by their sizes, countably infinite sets, sets of size continuum, and one set that is strictly bigger.

## Solution

The twelve sets fall into seven classes, and two sets have a bijection exactly when they lie in the same class.

- Class 1, size 1: $\operatorname{pow}(\emptyset) = \{\emptyset\}$.
- Class 2, size 2: $\{T, F\}$ and $\operatorname{pow}(\operatorname{pow}(\emptyset)) = \operatorname{pow}(\{\emptyset\}) = \{\emptyset, \{\emptyset\}\}$.
- Class 3, size 4: $\operatorname{pow}(\{T, F\})$.
- Class 4, countably infinite: $\mathbb{Z}$, $\mathbb{Q}$, and $\{0,1\}^{*}$.
- Class 5, size continuum: $\mathbb{R}$, $\mathbb{C}$, $\operatorname{pow}(\mathbb{Z})$, and $\{0,1\}^{\omega}$.
- Class 6, bigger than continuum: $\operatorname{pow}(\{0,1\}^{\omega})$.

Justifications.

- Finite sets with different element counts cannot be in bijection, so classes 1, 2, and 3 are separate.
- $\mathbb{Z}$ is countably infinite, $\mathbb{Q}$ is countably infinite (Corollary 8.1.10), and $\{0,1\}^{*}$ is countable (Problem 8.1). All three are infinite, so they are pairwise bijective.
- $\{0,1\}^{\omega} \mathrel{\text{bij}} \operatorname{pow}(\mathbb{N})$ by characteristic functions of subsets, and $\operatorname{pow}(\mathbb{N}) \mathrel{\text{bij}} \operatorname{pow}(\mathbb{Z})$ since $\mathbb{N} \mathrel{\text{bij}} \mathbb{Z}$. $\mathbb{R}$ is uncountable and $\{0,1\}^{\omega} \mathrel{\text{bij}} \mathbb{R}$ holds via binary expansions (or via Schröder-Bernstein from decimal expansions). $\mathbb{C}$ is $\mathbb{R}^2$, and $\mathbb{R}^2 \mathrel{\text{bij}} \mathbb{R}$ by the argument of Problem 8.19. So all of class 5 are pairwise bijective.
- $\operatorname{pow}(\{0,1\}^{\omega})$ is strictly bigger than $\{0,1\}^{\omega}$ by Cantor's Theorem 8.1.12, so it is in a class by itself. It has the same size as $\operatorname{pow}(\mathbb{R})$.
