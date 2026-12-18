---
id: "calc1-notes-varberg-calculus-c0329-q143"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 15
question_label: "6.5 Exercise 15"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A volume $v$ of gas is confined in a cylinder, one end of which is closed by a movable piston. If $A$ is the area in square inches of the face of the piston and $x$ is the distance in inches from the cylinder head to the piston, then $v = Ax$. The pressure of the confined gas is a continuous function $p$ of the volume, and $p(v) = p(Ax)$ will be denoted by $f(x)$. Show that the work done by the piston in compressing the gas from a volume $v_1 = Ax_1$ to a volume $v_2 = Ax_2$ is
$$W = A\int_{x_2}^{x_1} f(x)\,dx.$$
Hint: The total force on the face of the piston is $p(v)\cdot A = p(Ax)\cdot A = A\cdot f(x)$.

## Hint

The force at piston position $x$ is $A f(x)$; the piston moves from $x_1$ to $x_2$, so integrate force with respect to $x$ (with the orientation of compression).

## Solution

At position $x$ the gas pressure is $p(Ax) = f(x)$, so the force on the piston face is $A f(x)$. Compressing from $x_1$ to $x_2$ (with $x_2 < x_1$), the piston moves through $dx < 0$ against this force, so the work done on the gas is
$$\int_{x_1}^{x_2} A f(x)\,dx,$$
which is negative for compression. The work done by the piston in compressing the gas is its negative:
$$W = -\int_{x_1}^{x_2} A f(x)\,dx = A\int_{x_2}^{x_1} f(x)\,dx.$$
In terms of volume, $dv = A\,dx$, so this is also $W = -\int_{v_1}^{v_2} p\,dv = \int_{v_2}^{v_1} p\,dv$, the usual compression work.
