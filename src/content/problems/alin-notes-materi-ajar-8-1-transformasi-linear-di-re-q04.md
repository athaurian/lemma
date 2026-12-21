---
id: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.1 Transformasi Linear di Ruang Euclid"
paper_slug: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re"
question_number: 4
question_label: "Contoh 3"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_1 Transformasi Linear di RE.pdf (p. 17)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide proves linearity without printing a task sentence. The title 'Contoh 3: transformasi linear' and the written-out checks make the task explicit."
  - "The slide's last line reads T(u) + T(v), but the two inputs used in its proof are v and w. The solution uses the correct labels."
---

## Problem

Contoh 3: transformasi linear

Transformasi linear dari $P^2$ ke $P^3$. Untuk $v = a_0 + a_1 x + a_2 x^2 \in P^2$ didefinisikan

$$T: P^2 \to P^3, \qquad T(v) = a_1 x^2 + a_2 x^3.$$

Tunjukkan bahwa $T$ adalah transformasi linear.

## Hint

Test homogeneity and additivity on general polynomials. The map keeps only the coefficients of $x$ and $x^2$, shifts them up by one degree, and drops the constant term.

## Solution

Let $v = a_0 + a_1 x + a_2 x^2$ and $w = b_0 + b_1 x + b_2 x^2$ be polynomials in $P^2$, and let $k$ be a scalar.

Homogeneity:

$$T(kv) = T(ka_0 + ka_1 x + ka_2 x^2) = ka_1 x^2 + ka_2 x^3 = k(a_1 x^2 + a_2 x^3) = kT(v).$$

Additivity:

$$T(v + w) = T((a_0 + b_0) + (a_1 + b_1)x + (a_2 + b_2)x^2) = (a_1 + b_1)x^2 + (a_2 + b_2)x^3,$$

which splits as

$$(a_1 x^2 + a_2 x^3) + (b_1 x^2 + b_2 x^3) = T(v) + T(w).$$

Both properties hold, so $T$ is a linear transformation. It also sends the zero polynomial to the zero polynomial, as any linear map must.
