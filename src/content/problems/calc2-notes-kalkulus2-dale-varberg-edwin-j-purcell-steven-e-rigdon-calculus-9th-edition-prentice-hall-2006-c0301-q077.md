---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q077"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 316)"
rubric_files: []
has_diagram: false
---

## Problem

A volume $v$ of gas is confined in a cylinder, one end of which is closed by a movable piston. If $A$ is the area in square inches of the face of the piston and $x$ is the distance in inches from the cylinder head to the piston, then $v = Ax$. The pressure of the confined gas is a continuous function $p$ of the volume, and $p(v) = p(Ax)$ will be denoted by $f(x)$. Show that the work done by the piston in compressing the gas from a volume $v_1 = Ax_1$ to a volume $v_2 = Ax_2$ is

$$W = A\int_{x_2}^{x_1} f(x)\,dx$$

Hint: The total force on the face of the piston is $p(v)\cdot A = p(Ax)\cdot A = A\cdot f(x)$.

## Hint

Integrate the force the piston exerts over the distance it moves, and remember that during a compression the displacement is opposite to the outward pressure force.

## Solution

The force on the face of the piston at position $x$ is

$$F(x) = p(v)A = p(Ax)A = A\,f(x),$$

directed outward, toward increasing $x$. During a compression the piston moves from $x_1$ to $x_2$ with $x_2 < x_1$, and the force it exerts is directed toward decreasing $x$. Therefore the work done by the piston is

$$W = \int_{x_1}^{x_2}\left(-F(x)\right)dx = A\int_{x_2}^{x_1}f(x)\,dx.$$

Equivalently, substituting $v = Ax$ and $dv = A\,dx$ gives $W = \int_{v_2}^{v_1}p(v)\,dv$.

\boxed{W = A\int_{x_2}^{x_1} f(x)\,dx}
