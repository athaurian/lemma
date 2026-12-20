---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q288"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 19
question_label: "14.1 Exercise 19"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 743)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $f$ be a scalar field and $\mathbf{F}$ a vector field. Indicate which of the following are scalar fields, vector fields, or meaningless.

(a) $\operatorname{div} f$
(b) $\operatorname{grad} f$
(c) $\operatorname{curl} \mathbf{F}$
(d) $\operatorname{div}(\operatorname{grad} f)$
(e) $\operatorname{curl}(\operatorname{grad} f)$
(f) $\operatorname{grad}(\operatorname{div} \mathbf{F})$
(g) $\operatorname{curl}(\operatorname{curl} \mathbf{F})$
(h) $\operatorname{div}(\operatorname{div} \mathbf{F})$
(i) $\operatorname{grad}(\operatorname{grad} f)$
(j) $\operatorname{div}(\operatorname{curl}(\operatorname{grad} f))$
(k) $\operatorname{curl}(\operatorname{div}(\operatorname{grad} f))$

## Hint

Track the input and output type of each operator: grad takes a scalar to a vector, div and curl take a vector to a scalar and a vector respectively.

## Solution

The type rules are: $\operatorname{grad}$ takes a scalar field to a vector field, $\operatorname{div}$ takes a vector field to a scalar field, and $\operatorname{curl}$ takes a vector field to a vector field.

| Expression | Type |
| --- | --- |
| (a) $\operatorname{div} f$ | meaningless, $\operatorname{div}$ needs a vector field |
| (b) $\operatorname{grad} f$ | vector field |
| (c) $\operatorname{curl} \mathbf{F}$ | vector field |
| (d) $\operatorname{div}(\operatorname{grad} f)$ | scalar field |
| (e) $\operatorname{curl}(\operatorname{grad} f)$ | vector field |
| (f) $\operatorname{grad}(\operatorname{div} \mathbf{F})$ | vector field |
| (g) $\operatorname{curl}(\operatorname{curl} \mathbf{F})$ | vector field |
| (h) $\operatorname{div}(\operatorname{div} \mathbf{F})$ | meaningless, $\operatorname{div} \mathbf{F}$ is a scalar |
| (i) $\operatorname{grad}(\operatorname{grad} f)$ | meaningless, $\operatorname{grad}$ needs a scalar and $\operatorname{grad} f$ is a vector |
| (j) $\operatorname{div}(\operatorname{curl}(\operatorname{grad} f))$ | scalar field |
| (k) $\operatorname{curl}(\operatorname{div}(\operatorname{grad} f))$ | meaningless, $\operatorname{div}(\operatorname{grad} f)$ is a scalar |

Recall that (e) is always $\mathbf{0}$ and (j) is always $0$, but their types are as listed.
