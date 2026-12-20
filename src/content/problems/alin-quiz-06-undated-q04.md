---
id: "alin-quiz-06-undated-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Kuis 6 Aljabar Linear Kelas D"
paper_slug: "alin-quiz-06-undated"
question_number: 4
question_label: "4"
points: 20
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-06-undated-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Kuis 6 Kelas D.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The paper prints no academic year or term. Both are Unknown."
---

## Problem

4. [20 poin] Misalkan $T: \mathbb{R}^{3} \to P^{2}$, dengan

$$T((a,b,c)) = ax^{2} + 2cx$$

Apakah $T$ injektif (satu-satu)? Jelaskan.

## Hint

Compute the kernel. A polynomial is identically zero exactly when every coefficient is zero, and one nonzero vector in the kernel is enough to show the map is not injective.

## Solution

$T$ is **not** injective. Here $P^{2}$ is the space of polynomials of degree at most $2$, and $ax^{2} + 2cx$ is the zero polynomial exactly when both of its coefficients are zero:

$$\ker(T) = \{(a,b,c) : ax^{2} + 2cx = 0\} = \{(a,b,c) : a = 0,\ 2c = 0,\ b \text{ free}\} = \{(0,b,0) : b \in \mathbb{R}\} = \operatorname{span}\{(0,1,0)\}.$$

Since $\ker(T) \neq \{(0,0,0)\}$, the map is not one-to-one. Concretely,

$$T((0,1,0)) = 0 \cdot x^{2} + 2 \cdot 0 \cdot x = 0, \quad \text{but} \quad (0,1,0) \neq (0,0,0).$$

Equivalently, relative to the bases $\{(1,0,0), (0,1,0), (0,0,1)\}$ of $\mathbb{R}^{3}$ and $\{x^{2}, x, 1\}$ of $P^{2}$, the map has matrix

$$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{bmatrix},$$

whose rank is $2 < 3 = \dim \mathbb{R}^{3}$. Because the rank is smaller than the dimension of the domain, $T$ cannot be injective, which again gives a nontrivial kernel. The same computation shows $T$ is also not surjective: $\operatorname{range}(T) = \operatorname{span}\{x^{2}, x\}$ omits every nonzero constant polynomial.
