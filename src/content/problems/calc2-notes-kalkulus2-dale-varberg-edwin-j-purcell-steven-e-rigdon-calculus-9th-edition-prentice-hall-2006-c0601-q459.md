---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q459"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps124"
question_number: 31
question_label: "12.4 Exercise 31"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 650 / book p. 641)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove Theorem B for

(a) the three-variable case and

(b) the $n$-variable case. Hint: Denote the standard unit vectors by $\mathbf{i}_1,\mathbf{i}_2,\dots,\mathbf{i}_n$.

## Hint

Write $\Delta f = \sum f_i\,\Delta u_i + o(|\Delta\mathbf{u}|)$ using differentiability, then divide by $\Delta t$ and let $\Delta t \to 0$.

## Solution

Theorem B (the chain rule): if $u = f(u_1,\dots,u_n)$ is differentiable and each $u_i = g_i(t)$ is differentiable, then

$$\frac{du}{dt} = \sum_{i=1}^{n}\frac{\partial f}{\partial u_i}\frac{du_i}{dt} = \nabla f\cdot\mathbf{u}'(t).$$

(a) Three variables. Let $\Delta u_i = g_i(t+\Delta t)-g_i(t)$ and $\Delta f = f(u_1+\Delta u_1,u_2+\Delta u_2,u_3+\Delta u_3)-f(u_1,u_2,u_3)$. Differentiability of $f$ means

$$\Delta f = f_1\Delta u_1+f_2\Delta u_2+f_3\Delta u_3+\epsilon_1\Delta u_1+\epsilon_2\Delta u_2+\epsilon_3\Delta u_3,$$

where $\epsilon_i\to 0$ as $(\Delta u_1,\Delta u_2,\Delta u_3)\to\mathbf{0}$. Dividing by $\Delta t$,

$$\frac{\Delta f}{\Delta t} = \sum_{i=1}^{3}f_i\frac{\Delta u_i}{\Delta t}+\sum_{i=1}^{3}\epsilon_i\frac{\Delta u_i}{\Delta t}.$$

As $\Delta t\to 0$, $\Delta u_i/\Delta t \to g_i'(t)$ and $\Delta u_i\to 0$, so $\epsilon_i\to 0$ and the second sum tends to zero. Hence $du/dt = f_1g_1'+f_2g_2'+f_3g_3'$.

(b) $n$ variables. The same argument with the sums over $i = 1,\dots,n$:

$$\Delta f = \sum_{i=1}^{n}f_i\Delta u_i + \sum_{i=1}^{n}\epsilon_i\Delta u_i,$$

so after dividing by $\Delta t$ and taking the limit, $\dfrac{du}{dt} = \sum_{i=1}^{n}f_i g_i'(t)$.
