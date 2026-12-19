---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q68"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 68
question_label: "Supp. #1"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 656 / book p. 635)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

1. Let $S$ be the set of all strings of English letters. Determine whether these relations are reflexive, irreflexive, symmetric, antisymmetric, and/or transitive.

a) $R_1 = \{(a, b) \mid a \text{ and } b \text{ have no letters in common}\}$

b) $R_2 = \{(a, b) \mid a \text{ and } b \text{ are not the same length}\}$

c) $R_3 = \{(a, b) \mid a \text{ is longer than } b\}$

## Hint

Test each property with the empty string, with a string and itself, and with short strings such as $a$, $b$, $ab$. For transitivity, chain two related pairs and check whether the shortcut is related.

## Solution

a) $R_1$: not reflexive, since a nonempty string shares its letters with itself. Not irreflexive, since the empty string has no letters in common with itself. Symmetric. Not antisymmetric, since two distinct strings with disjoint letters are related in both directions. Not transitive: $a$ is related to $b$ and $b$ to $a$, but $a$ is not related to $a$.

b) $R_2$: not reflexive. Irreflexive, since no string differs in length from itself. Symmetric. Not antisymmetric, since $a$ and $bb$ are related in both directions. Not transitive: $a$ and $bb$ are related, $bb$ and $c$ are related, but $a$ and $c$ have the same length.

c) $R_3$: not reflexive and not symmetric. Irreflexive. Antisymmetric, since $a$ longer than $b$ and $b$ longer than $a$ cannot both hold. Transitive, since length is transitive.
