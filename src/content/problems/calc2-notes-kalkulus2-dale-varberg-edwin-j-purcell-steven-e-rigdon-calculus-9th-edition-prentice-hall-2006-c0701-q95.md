---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q95"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 21
question_label: "13.6 Exercise 21"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 714)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Another Old Goat Problem** (see Problem Set 10.7) Four goats have grazing areas $A$, $B$, $C$, and $D$, respectively. The first three goats are each tethered by ropes of length $b$, the first on a flat plane, the second on the outside of a sphere of radius $a$, and the third on the inside of a sphere of radius $a$. The fourth goat must stay inside a ring of radius $b$ that has been dropped over a sphere of radius $a$. Determine formulas for $A$, $B$, $C$, and $D$ and arrange them in order of size. Assume that $b<a$.

## Hint

On a sphere of radius $a$ a rope of length $b$ reaches a cap of spherical angle $b/a$, whose area is $2\pi a^2(1-\cos(b/a))$. The ring of radius $b$ cuts off a cap of height $a-\sqrt{a^2-b^2}$.

## Solution

On the flat plane the goat reaches a disk: $A=\pi b^2$.

On a sphere, a rope of length $b$ reaches the cap of geodesic radius $b$, that is of spherical angle $b/a$. By Problem 20, $$B = C = 2\pi a^2\left(1-\cos\frac{b}{a}\right).$$

The ring of radius $b$ dropped over the sphere sits at the circle where the sphere has radius $b$, at height $\sqrt{a^2-b^2}$. The goat inside it grazes a cap of height $a-\sqrt{a^2-b^2}$: $$D = 2\pi a\left(a-\sqrt{a^2-b^2}\right).$$

Ordering: with $u=b/a\in(0,1)$, $A=\pi a^2u^2$, $B=C=\pi a^2\cdot 2(1-\cos u)$ and $D=\pi a^2\cdot 2(1-\sqrt{1-u^2})$. Since $2(1-\cos u)=4\sin^2(u/2)<u^2$ and $2(1-\sqrt{1-u^2})=\frac{2u^2}{1+\sqrt{1-u^2}}>u^2$, $$\boxed{B=C<A<D}$$
