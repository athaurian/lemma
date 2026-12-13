---
id: "dm1-worksheet-pembuktian-himpunan-q02"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Worksheet Discrete Mathematics 1 - Pembuktian Himpunan"
paper_slug: "dm1-worksheet-pembuktian-himpunan"
question_number: 2
question_label: "Contoh 2"
points: null
language: "mixed"
topics:
  - "sets"
  - "propositional-logic"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/worksheets/pembuktian_himpunan.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints a worked solution; the Solution section transcribes it."
  - "Page 3 is an image-only screenshot, so the text was read from the OCR layer. Overlines are lost in OCR and were restored from the surrounding proof."
---

## Problem

Contoh 2

Use set builder notation and logical equivalences to establish the second De Morgan law $\overline{A \cap B} = \overline{A} \cup \overline{B}$.

## Hint

Start from the left-hand side, translate membership into a logical statement one connective at a time, apply the De Morgan law for propositions, then translate back into set notation.

## Solution

We can prove this identity with the following steps.

$$
\begin{aligned}
\overline{A \cap B}
&= \{x \mid x \notin A \cap B\} && \text{by definition of complement} \\
&= \{x \mid \neg(x \in A \cap B)\} && \text{by definition of does not belong symbol} \\
&= \{x \mid \neg(x \in A \land x \in B)\} && \text{by definition of intersection} \\
&= \{x \mid \neg(x \in A) \lor \neg(x \in B)\} && \text{by the first De Morgan law for logical equivalences} \\
&= \{x \mid x \notin A \lor x \notin B\} && \text{by definition of does not belong symbol} \\
&= \{x \mid x \in \overline{A} \lor x \in \overline{B}\} && \text{by definition of complement} \\
&= \{x \mid x \in \overline{A} \cup \overline{B}\} && \text{by definition of union} \\
&= \overline{A} \cup \overline{B} && \text{by meaning of set builder notation}
\end{aligned}
$$
