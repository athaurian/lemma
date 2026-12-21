---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q186"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 186
question_label: "5.3 Exercise 35"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 337 / book p. 323)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The two parts of this exercise lead you through a proof of Theorem 5.3.8.

a. For notational simplicity, let

$$M = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}$$

and let $\mathbf{u} = \operatorname{Re}(\mathbf{x})$ and $\mathbf{v} = \operatorname{Im}(\mathbf{x})$, so $P = [\mathbf{u}\ |\ \mathbf{v}]$. Show that the relationship $A\mathbf{x} = \lambda\mathbf{x}$ implies that

$$A\mathbf{x} = (a\mathbf{u} + b\mathbf{v}) + i(-b\mathbf{u} + a\mathbf{v})$$

and then equate real and imaginary parts in this equation to show that

$$AP = [A\mathbf{u}\ |\ A\mathbf{v}] = [a\mathbf{u} + b\mathbf{v}\ |\ -b\mathbf{u} + a\mathbf{v}] = PM.$$

b. Show that $P$ is invertible, thereby completing the proof, since the result in part (a) implies that $A = PMP^{-1}$. [Hint: If $P$ is not invertible, then one of its column vectors is a real scalar multiple of the other, say $\mathbf{v} = c\mathbf{u}$. Substitute this into the equations $A\mathbf{u} = a\mathbf{u} + b\mathbf{v}$ and $A\mathbf{v} = -b\mathbf{u} + a\mathbf{v}$ obtained in part (a), and show that $(1 + c^2)b\mathbf{u} = 0$. Finally, show that this leads to a contradiction, thereby proving that $P$ is invertible.]

## Hint

Write $\mathbf{x} = \mathbf{u} + i\mathbf{v}$ and $\lambda = a - bi$, as in Theorem 5.3.8. For part (b), the contradiction is $b = 0$, which would make the eigenvalues real.

## Solution

a. By Theorem 5.3.8, $\mathbf{x}$ is an eigenvector for $\lambda = a - bi$, so

$$\lambda\mathbf{x} = (a - bi)(\mathbf{u} + i\mathbf{v}) = (a\mathbf{u} + b\mathbf{v}) + i(a\mathbf{v} - b\mathbf{u}).$$

Because $A$ is real, $A\mathbf{x} = A\mathbf{u} + iA\mathbf{v}$. Equating the two expressions for $A\mathbf{x}$ and comparing real and imaginary parts gives

$$A\mathbf{u} = a\mathbf{u} + b\mathbf{v}, \qquad A\mathbf{v} = -b\mathbf{u} + a\mathbf{v}.$$

Hence

$$AP = [A\mathbf{u}\ |\ A\mathbf{v}] = [a\mathbf{u} + b\mathbf{v}\ |\ -b\mathbf{u} + a\mathbf{v}],$$

and

$$PM = [\mathbf{u}\ |\ \mathbf{v}]\begin{bmatrix} a & -b \\ b & a \end{bmatrix} = [a\mathbf{u} + b\mathbf{v}\ |\ -b\mathbf{u} + a\mathbf{v}].$$

The two right-hand sides are equal, so $AP = PM$.

b. Suppose $P$ is not invertible. Then its columns $\mathbf{u}$ and $\mathbf{v}$ are linearly dependent. If $\mathbf{u} \neq \mathbf{0}$, we can write $\mathbf{v} = c\mathbf{u}$ with $c$ real. Substituting into $A\mathbf{v} = -b\mathbf{u} + a\mathbf{v}$ gives

$$A(c\mathbf{u}) = cA\mathbf{u} = c(a\mathbf{u} + b\mathbf{v}) = c(a + bc)\mathbf{u},$$

while $-b\mathbf{u} + a\mathbf{v} = (-b + ac)\mathbf{u}$. Comparing,

$$c(a + bc) = -b + ac,$$

so $bc^2 = -b$, that is, $(1 + c^2)b = 0$. Since $1 + c^2 > 0$, this forces $b = 0$, contradicting the hypothesis that $A$ has nonreal eigenvalues ($b \neq 0$). If $\mathbf{u} = \mathbf{0}$, then $A\mathbf{u} = \mathbf{0}$ combined with $A\mathbf{u} = a\mathbf{u} + b\mathbf{v} = b\mathbf{v}$ gives $b\mathbf{v} = \mathbf{0}$, so again $b = 0$ (as $\mathbf{v} \neq \mathbf{0}$ when $P \neq 0$). Both cases contradict $b \neq 0$, so $P$ is invertible. From $AP = PM$ it follows that $A = PMP^{-1}$.
