---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q54"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.15 (Genetics)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1015"
question_number: 11
question_label: "T2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q54.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 687 / book p. 673)"
rubric_files: []
---

## Problem

(a) Given
$$P=\begin{bmatrix} 1 & 0 & -1 & 1 & \frac{1}{4}(-3-\sqrt{5}) & \frac{1}{4}(-3+\sqrt{5}) \\ 0 & 0 & 2 & -6 & 1 & 1 \\ 0 & 0 & -1 & -3 & \frac{1}{4}(-1+\sqrt{5}) & \frac{1}{4}(-1-\sqrt{5}) \\ 0 & 0 & 1 & 3 & \frac{1}{4}(-1+\sqrt{5}) & \frac{1}{4}(-1-\sqrt{5}) \\ 0 & 0 & -2 & 6 & 1 & 1 \\ 0 & 1 & 1 & -1 & \frac{1}{4}(-3-\sqrt{5}) & \frac{1}{4}(-3+\sqrt{5}) \end{bmatrix}$$
from Equation (12) and
$$\lim_{n\to\infty}D^{n}=\begin{bmatrix} 1 & 0 & 0 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{bmatrix}$$
use a computer to show that
$$\lim_{n\to\infty}M^{n}=\begin{bmatrix} 1 & 2/3 & 1/3 & 2/3 & 1/3 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 1/3 & 2/3 & 1/3 & 2/3 & 1 \end{bmatrix}.$$

(b) Use a computer to calculate $M^{n}$ for $n=10,20,30,40,50,60,70$, and then compare your results to the limit in part (a).

## Hint

The columns of $P$ are eigenvectors of $M$, in the order of the eigenvalues $1,1,\frac{1}{2},-\frac{1}{2},\frac{1+\sqrt{5}}{4},\frac{1-\sqrt{5}}{4}$. Since only the two $1$'s survive in $\lim D^{n}$, only the first two columns of $P$ and the first two rows of $P^{-1}$ matter.

## Solution

(a) Direct multiplication shows that the columns of $P$ are eigenvectors of $M$ with eigenvalues $1,1,\frac{1}{2},-\frac{1}{2},\frac{1+\sqrt{5}}{4},\frac{1-\sqrt{5}}{4}$ respectively. Since $M^{n}=PD^{n}P^{-1}$ and $D^{n}\to\operatorname{diag}(1,1,0,0,0,0)$, we get
$$\lim_{n\to\infty}M^{n}=P\operatorname{diag}(1,1,0,0,0,0)P^{-1},$$
which evaluates to the matrix displayed in the problem.

(b) Numerically, with $\mathbf{x}^{(0)}=\frac{1}{6}(1,\ldots,1)^{T}$:

| $n$ | 10 | 20 | 30 | 40 | 50 | 60 | 70 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $a_n$ | .4576 | .4949 | .4994 | .49993 | .499991 | .4999989 | .4999999 |
| $b_n$ | .0324 | .00389 | .000467 | .0000561 | .0000067 | .00000081 | .00000010 |

The values approach $(1/2,0,0,0,0,1/2)$, matching the first row of the limit matrix applied to $\mathbf{x}^{(0)}$, just as in Exercise T1.

## Verification

The script `pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q54.py` checks that the columns of $P$ are eigenvectors with the stated eigenvalues and that $P\operatorname{diag}(1,1,0,0,0,0)P^{-1}$ equals the limit matrix.
