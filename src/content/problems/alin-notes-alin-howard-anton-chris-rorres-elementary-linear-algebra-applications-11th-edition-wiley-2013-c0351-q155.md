---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q155"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 45
question_label: "45"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 377 / book p. 363)"
rubric_files: []
has_diagram: false
---

## Problem

45. Prove: If $u$ and $v$ are $n \times 1$ matrices and $A$ is an $n \times n$ matrix, then
$$(v^{T}A^{T}Au)^2 \le (u^{T}A^{T}Au)(v^{T}A^{T}Av).$$

## Hint

Apply the Cauchy–Schwarz inequality in $R^n$ to the vectors $Au$ and $Av$.

## Solution

Let $x = Au$ and $y = Av$, vectors in $R^n$ with the Euclidean inner product. The Cauchy–Schwarz inequality gives
$$\langle x, y\rangle^2 \le \|x\|^2\|y\|^2.$$
Now
$$\langle x, y\rangle = (Au)\cdot(Av) = (Au)^{T}(Av) = u^{T}A^{T}Av = v^{T}A^{T}Au,$$
where the last equality holds because the scalar $u^{T}A^{T}Av$ equals its transpose $v^{T}A^{T}Au$. Moreover,
$$\|x\|^2 = (Au)^{T}(Au) = u^{T}A^{T}Au, \qquad \|y\|^2 = (Av)^{T}(Av) = v^{T}A^{T}Av.$$
Substituting these expressions into the Cauchy–Schwarz inequality yields
$$(v^{T}A^{T}Au)^2 \le (u^{T}A^{T}Au)(v^{T}A^{T}Av).$$
