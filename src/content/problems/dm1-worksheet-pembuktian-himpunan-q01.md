---
id: "dm1-worksheet-pembuktian-himpunan-q01"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Worksheet Discrete Mathematics 1 - Pembuktian Himpunan"
paper_slug: "dm1-worksheet-pembuktian-himpunan"
question_number: 1
question_label: "Contoh 1 (ii)"
points: null
language: "mixed"
topics:
  - "sets"
  - "proof-methods"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/worksheets/pembuktian_himpunan.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Page 2 of the source is a low-resolution screenshot with no usable text layer; the statement and the printed proof of part (i) were recovered by OCR of the embedded image."
  - "The worksheet prints the proof of (i) as a model (a vacuous proof) and explicitly leaves (ii) as the exercise, so the task here is (ii)."
---

## Problem

Contoh 1

For every set $S$, (i) $\emptyset \subseteq S$ and (ii) $S \subseteq S$.

Latihan: buktikan bagian (ii)

## Hint

A subset proof has a fixed shape: to show $X \subseteq Y$, take an arbitrary element $x$ and prove the implication $x \in X \to x \in Y$. For part (ii) the implication becomes $x \in S \to x \in S$, whose conclusion is exactly its hypothesis.

## Solution

**The source's model proof of (i) (vacuous proof).** Let $S$ be a set. To show that $\emptyset \subseteq S$ we must show that $\forall x\,(x \in \emptyset \to x \in S)$ is true. Because the empty set contains no elements, $x \in \emptyset$ is always false. The conditional statement $x \in \emptyset \to x \in S$ is always true, because its hypothesis is always false and a conditional statement with a false hypothesis is true. That is, $\forall x\,(x \in \emptyset \to x \in S)$ is true, which completes the proof of (i). This is an example of a vacuous proof.

**Proof of (ii).** Let $S$ be a set. To show that $S \subseteq S$ we must show that $\forall x\,(x \in S \to x \in S)$ is true. For an arbitrary element $x$, the conditional statement $x \in S \to x \in S$ is true: whenever the hypothesis $x \in S$ is true, the conclusion $x \in S$ is true by assumption. Since $x$ was arbitrary, $\forall x\,(x \in S \to x \in S)$ is true, and $S \subseteq S$. This is an example of a trivial proof, because the conclusion is known to be true whenever the hypothesis is true. $\blacksquare$
