---
id: dm1-worksheet-pembuktian-himpunan-q05
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Worksheet Discrete Mathematics 1 - Pembuktian Himpunan
paper_slug: dm1-worksheet-pembuktian-himpunan
question_number: 5
question_label: Contoh 5
points: null
language: mixed
topics:
- sets
- propositional-logic
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
source_files:
- md_01/worksheets/pembuktian_himpunan.pdf (p. 6)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The source prints a worked solution; the Solution section transcribes it.
- Page 6 is an image-only screenshot, so the text was read from the OCR layer. Overlines are lost in OCR and were restored from the printed law names.
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q077
---

## Problem

Contoh 5

Let $A$, $B$, and $C$ be sets. Show that $\overline{A \cup (B \cap C)} = (\overline{C} \cup \overline{B}) \cap \overline{A}$.

## Hint

Apply the De Morgan laws from the outside in: first split the complement of the union, then the complement of the intersection. Finish by reordering the terms with the commutative laws.

## Solution

We have

$$
\begin{aligned}
\overline{A \cup (B \cap C)}
&= \overline{A} \cap \overline{B \cap C} && \text{by the first De Morgan law} \\
&= \overline{A} \cap (\overline{B} \cup \overline{C}) && \text{by the second De Morgan law} \\
&= (\overline{B} \cup \overline{C}) \cap \overline{A} && \text{by the commutative law for intersections} \\
&= (\overline{C} \cup \overline{B}) \cap \overline{A} && \text{by the commutative law for unions.}
\end{aligned}
$$
