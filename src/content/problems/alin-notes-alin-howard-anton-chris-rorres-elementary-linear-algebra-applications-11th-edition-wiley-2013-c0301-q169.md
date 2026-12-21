---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q169"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 339 / book p. 325)"
rubric_files: []
has_diagram: false
---

## Problem

35. The two parts of this exercise lead you through a proof of Theorem 5.3.8.

(a) For notational simplicity, let

$$M = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}$$

and let $\mathbf{u} = \operatorname{Re}(\mathbf{x})$ and $\mathbf{v} = \operatorname{Im}(\mathbf{x})$, so $P = [\mathbf{u} \mid \mathbf{v}]$. Show that the relationship $A\mathbf{x} = \lambda\mathbf{x}$ implies that

$$A\mathbf{x} = (a\mathbf{u} + b\mathbf{v}) + i(-b\mathbf{u} + a\mathbf{v})$$

and then equate real and imaginary parts in this equation to show that

$$AP = [A\mathbf{u} \mid A\mathbf{v}] = [a\mathbf{u} + b\mathbf{v} \mid -b\mathbf{u} + a\mathbf{v}] = PM.$$

(b) Show that $P$ is invertible, thereby completing the proof, since the result in part (a) implies that $A = PMP^{-1}$.

[Hint: If $P$ is not invertible, then one of its column vectors is a real scalar multiple of the other, say $\mathbf{v} = c\mathbf{u}$. Substitute this into the equations $A\mathbf{u} = a\mathbf{u} + b\mathbf{v}$ and $A\mathbf{v} = -b\mathbf{u} + a\mathbf{v}$ obtained in part (a), and show that $(1 + c^2)b\mathbf{u} = 0$. Finally, show that this leads to a contradiction, thereby proving that $P$ is invertible.]

## Hint

Write $\mathbf{x} = \mathbf{u} + i\mathbf{v}$ and $\lambda = a - bi$, expand $\lambda\mathbf{x}$, and use that $A$ is real so that $A\mathbf{x} = A\mathbf{u} + iA\mathbf{v}$.

## Solution

Let $\lambda = a - bi$ with $b \ne 0$ and $\mathbf{x} = \mathbf{u} + i\mathbf{v}$, where $\mathbf{u} = \operatorname{Re}(\mathbf{x})$ and $\mathbf{v} = \operatorname{Im}(\mathbf{x})$.

(a) Since $A$ is real, $A\mathbf{x} = A\mathbf{u} + iA\mathbf{v}$. On the other hand,

$$\lambda\mathbf{x} = (a - bi)(\mathbf{u} + i\mathbf{v}) = a\mathbf{u} + ai\mathbf{v} - bi\mathbf{u} - bi\cdot i\mathbf{v} = (a\mathbf{u} + b\mathbf{v}) + i(-b\mathbf{u} + a\mathbf{v}).$$

Equating the real and imaginary parts of $A\mathbf{x} = \lambda\mathbf{x}$ gives

$$A\mathbf{u} = a\mathbf{u} + b\mathbf{v}, \qquad A\mathbf{v} = -b\mathbf{u} + a\mathbf{v}.$$

Therefore

$$AP = A[\mathbf{u} \mid \mathbf{v}] = [A\mathbf{u} \mid A\mathbf{v}] = [a\mathbf{u} + b\mathbf{v} \mid -b\mathbf{u} + a\mathbf{v}],$$

and

$$PM = [\mathbf{u} \mid \mathbf{v}]\begin{bmatrix} a & -b \\ b & a \end{bmatrix} = [a\mathbf{u} + b\mathbf{v} \mid -b\mathbf{u} + a\mathbf{v}].$$

Hence $AP = PM$.

(b) First note that $\mathbf{u} \ne \mathbf{0}$ and $\mathbf{v} \ne \mathbf{0}$: if $\mathbf{u} = \mathbf{0}$, then $\mathbf{0} = A\mathbf{u} = a\mathbf{u} + b\mathbf{v} = b\mathbf{v}$ would force $b = 0$ or $\mathbf{v} = \mathbf{0}$, and similarly for $\mathbf{v} = \mathbf{0}$ the equation $A\mathbf{v} = -b\mathbf{u} + a\mathbf{v}$ would give $b = 0$ or $\mathbf{u} = \mathbf{0}$. Both contradict $b \ne 0$ and $\mathbf{x} \ne \mathbf{0}$.

Suppose $P$ is not invertible. Then its two columns are linearly dependent, so one is a real scalar multiple of the other. Write $\mathbf{v} = c\mathbf{u}$ with $c$ real (if instead $\mathbf{u} = c\mathbf{v}$, then $\mathbf{v} = (1/c)\mathbf{u}$ and the same argument applies).

Substituting $\mathbf{v} = c\mathbf{u}$ into the two equations of part (a):

$$A\mathbf{u} = a\mathbf{u} + b\mathbf{v} = (a + bc)\mathbf{u}, \qquad A\mathbf{v} = -b\mathbf{u} + a\mathbf{v} = (-b + ac)\mathbf{u}.$$

Also $A\mathbf{v} = A(c\mathbf{u}) = cA\mathbf{u} = c(a + bc)\mathbf{u}$. Comparing the two expressions for $A\mathbf{v}$,

$$(-b + ac)\mathbf{u} = (ac + bc^2)\mathbf{u},$$

so $(1 + c^2)b\,\mathbf{u} = \mathbf{0}$. Since $\mathbf{u} \ne \mathbf{0}$ and $b \ne 0$, this forces $1 + c^2 = 0$, which has no real solution $c$. This contradiction shows that $P$ is invertible. Finally, $AP = PM$ gives $A = PMP^{-1}$.
