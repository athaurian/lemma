---
id: "alin-notes-materi-ajar-4-1-aljabar-vektor-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 4.1 Aljabar Vektor"
paper_slug: "alin-notes-materi-ajar-4-1-aljabar-vektor"
question_number: 2
question_label: "Cross product dua himpunan"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-4-1-aljabar-vektor-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 4_1 Aljabar Vektor.pdf (p. 10)"
rubric_files: []
has_diagram: false
---

## Problem

Cross product dua himpunan

$$A = \{a, b\}$$

$$B = \{9, 7, 0\}$$

$$A \times B = \{(a, 9), (a, 7), (a, 0), (b, 9), (b, 7), (b, 0)\}$$

$$B \times A = \{(9, a), (7, a), (0, a), (9, b), (7, b), (0, b)\}$$

$$A \times A = A^2 = \ldots\ldots\ldots$$

$R$ himpunan semua bilangan real

## Hint

$A \times A$ is the set of all ordered pairs whose two entries come from $A$, in every combination. It is not the set of squares of the elements of $A$.

## Solution

The Cartesian product $X \times Y$ collects every ordered pair $(x, y)$ with $x \in X$ and $y \in Y$. For $A \times A$ both entries come from $A = \{a, b\}$: two choices for the first entry and two for the second give $2 \cdot 2 = 4$ pairs,

$$
A^2 = A \times A = \{(a, a), (a, b), (b, a), (b, b)\}.
$$

The pairs shown for $A \times B$ and $B \times A$ confirm the rule: $|A \times B| = |A| \cdot |B| = 2 \cdot 3 = 6$, and the order inside each pair matters, so $(a, 9) \in A \times B$ while $(9, a) \in B \times A$. Note also that $A^2$ here means the product $A \times A$, not $\{a^2, b^2\}$.
