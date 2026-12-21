---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q152"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 152
question_label: "T2"
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q152.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 221)"
rubric_files: []
has_diagram: false
---

## Problem

Let $V$ be the subspace of $C^\infty(-\infty, \infty)$ spanned by the vectors in the set
$$B = \{1, \cos x, \cos^2 x, \cos^3 x, \cos^4 x, \cos^5 x\}$$
and accept without proof that $B$ is a basis for $V$. Confirm that the following vectors are in $V$, and find their coordinate vectors relative to $B$.
$$\mathbf{f}_0 = 1, \quad \mathbf{f}_1 = \cos x, \quad \mathbf{f}_2 = \cos 2x, \quad \mathbf{f}_3 = \cos 3x, \quad \mathbf{f}_4 = \cos 4x, \quad \mathbf{f}_5 = \cos 5x$$

## Hint

Use the multiple-angle identities, for example $\cos 2x = 2\cos^2 x - 1$ and $\cos 3x = 4\cos^3 x - 3\cos x$.

## Solution

Using the identities
$$\begin{aligned} \cos 2x &= 2\cos^2 x - 1 \\ \cos 3x &= 4\cos^3 x - 3\cos x \\ \cos 4x &= 8\cos^4 x - 8\cos^2 x + 1 \\ \cos 5x &= 16\cos^5 x - 20\cos^3 x + 5\cos x \end{aligned}$$
all six functions are polynomials in $\cos x$, hence in $V$. Their coordinate vectors relative to $B = \{1, \cos x, \cos^2 x, \ldots, \cos^5 x\}$ are
$$\begin{aligned} (\mathbf{f}_0)_B &= (1, 0, 0, 0, 0, 0) \\ (\mathbf{f}_1)_B &= (0, 1, 0, 0, 0, 0) \\ (\mathbf{f}_2)_B &= (-1, 0, 2, 0, 0, 0) \\ (\mathbf{f}_3)_B &= (0, -3, 0, 4, 0, 0) \\ (\mathbf{f}_4)_B &= (1, 0, -8, 0, 8, 0) \\ (\mathbf{f}_5)_B &= (0, 5, 0, -20, 0, 16) \end{aligned}$$
