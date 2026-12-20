---
id: "alin-npc-lk-04-q27"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-gasal"
question_number: 27
question_label: "C4"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK4 (tidak wajib dikumpulkan)/LK04_VektorRVU_Rev01_Okt2025.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$Span(A)$ merupakan subruang dari $Span(B)$, maka $A$ adalah subset dari $B$

## Hint

The span of a set is the set of all linear combinations. One vector in $A$ can be a combination of vectors in $B$ without belonging to $B$.

## Solution

**SALAH.** The valid implication is the converse: if $A \subseteq B$, then $Span(A) \subseteq Span(B)$. But $Span(A) \subseteq Span(B)$ does not force $A \subseteq B$.

Counterexample:

$$A = \{(1,1)\}, \qquad B = \{(1,0), (0,1)\}.$$

Then $Span(A) = \{(t,t) : t \in \mathbb{R}\}$, which is contained in $Span(B) = \mathbb{R}^{2}$, but $(1,1) \notin B$. So $A$ is not a subset of $B$.
