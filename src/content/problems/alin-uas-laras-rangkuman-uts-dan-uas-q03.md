---
id: "alin-uas-laras-rangkuman-uts-dan-uas-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Rangkuman UTS dan UAS Aljabar Linear"
paper_slug: "alin-uas-laras-rangkuman-uts-dan-uas"
question_number: 3
question_label: "②"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uas-laras-rangkuman-uts-dan-uas-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/[Laras] Rangkuman UTS dan UAS.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Handwritten summary notes by Tengku Laras Mahalayati (NPM 2206081641); no academic year, term, or point weights are printed, so those fields are Unknown or null."
  - "The source is a worked example that computes Span(S5) and labels the set 'bergantung linier'. The task wording ('Tentukan ...') is inferred from that computation; the given vectors and the conclusion are verbatim."
---

## Problem

② $S_5 = \{(2,1), (4,2)\}$

Tentukan $\operatorname{Span}(S_5)$ dan tentukan apakah $S_5$ bebas linier atau bergantung linier.

## Hint

Compare the two vectors first: is one a scalar times the other? Then set $d = a + 2b$ to describe every combination $a(2,1) + b(4,2)$.

## Solution

A general linear combination is
$$a(2,1) + b(4,2) = (2a + 4b,\ a + 2b).$$

**Linear dependence.** Since $(4,2) = 2(2,1)$, the second vector is twice the first, so $S_5$ is linearly dependent (*bergantung linier*), as the source concludes.

**Span.** Put $d = a + 2b$. Then
$$(2a + 4b,\ a + 2b) = (2d, d),$$
so every combination lies on the line $y = x/2$. Every point $(2d, d)$ of that line is obtained with $a = d$ and $b = 0$. Hence
$$\operatorname{Span}(S_5) = \{(2d, d) \mid d \in \mathbb{R}\}.$$
