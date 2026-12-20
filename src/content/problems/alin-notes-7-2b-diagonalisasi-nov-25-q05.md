---
id: "alin-notes-7-2b-diagonalisasi-nov-25-q05"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.2b Diagonalisasi (lanjutan)"
paper_slug: "alin-notes-7-2b-diagonalisasi-nov-25"
question_number: 5
question_label: "Prosedur mendiagonalkan A"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.2b Diagonalisasi Nov 25.pdf (p. 9)"
rubric_files: []
has_diagram: false
---

## Problem

$A$ dapat didiagonalkan. Bagaimana prosedur mendiagonalkan $A$?

## Hint

Build $P$ from eigenvectors and put the matching eigenvalues on the diagonal of $D$, then $A = PDP^{-1}$.

## Solution

1. Check the condition: confirm that $A$ is diagonalizable, for example by verifying $mg(\lambda) = ma(\lambda)$ for every eigenvalue.
2. Find all eigenvalues: form the characteristic equation $\det(\lambda I - A) = 0$.
3. Solve it: the roots are the eigenvalues, with their algebraic multiplicities.
4. For each eigenvalue find a basis of the eigenspace $E_\lambda = \mathrm{Null}(A - \lambda I)$ by solving $(A - \lambda I)x = 0$.
5. Collect all basis vectors as columns of $P$ and place the matching eigenvalues on the diagonal of $D$ in the same order.

Then $D = P^{-1}AP$, equivalently $A = PDP^{-1}$. The procedure works because $AP = PD$: the $j$-th column of both sides equals $A v_j = \lambda_j v_j$, where $v_j$ is the $j$-th column of $P$ and $\lambda_j$ its eigenvalue. Since the $n$ columns are linearly independent, $P$ is invertible, and multiplying $AP = PD$ on the left by $P^{-1}$ gives $P^{-1}AP = D$.
