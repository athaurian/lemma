---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q029"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 29
question_label: "12.5 Exercise 29"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q029.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 656)"
rubric_files: []
has_diagram: false
---

## Problem

The temperature $T$ in degrees Celsius at $(x,y,z)$ is given by $T=10/(x^{2}+y^{2}+z^{2})$, where distances are in meters. A bee is flying away from the hot spot at the origin on a spiral path so that its position vector at time $t$ seconds is
$$\mathbf{r}(t)=t\cos\pi t\,\mathbf{i}+t\sin\pi t\,\mathbf{j}+t\,\mathbf{k}.$$
Determine the rate of change of $T$ in each case.
(a) With respect to distance traveled at $t=1$.
(b) With respect to time at $t=1$. (Think of two ways to do this.)

## Hint

At $t=1$ the bee is at $(-1,0,1)$. Compute $\nabla T$ there and the velocity $\mathbf{r}'(1)$. The rate with respect to time is $\nabla T\cdot\mathbf{r}'$, and with respect to distance it is $\nabla T\cdot\mathbf{r}'/|\mathbf{r}'|$.

## Solution

At $t=1$: $\mathbf{r}(1)=(-1,0,1)$ and $|\mathbf{r}(1)|^{2}=2$. Since
$$\nabla T=-\frac{20}{(x^{2}+y^{2}+z^{2})^{2}}(x,y,z),$$
we get
$$\nabla T(-1,0,1)=-\frac{20}{4}(-1,0,1)=(5,0,-5).$$

The velocity is
$$\mathbf{r}'(t)=(\cos\pi t-\pi t\sin\pi t)\,\mathbf{i}+(\sin\pi t+\pi t\cos\pi t)\,\mathbf{j}+\mathbf{k},$$
so $\mathbf{r}'(1)=(-1,-\pi,1)$ and $|\mathbf{r}'(1)|=\sqrt{\pi^{2}+2}$.

(a) The rate with respect to distance traveled is the directional derivative in the direction of motion:
$$\frac{\nabla T\cdot\mathbf{r}'}{|\mathbf{r}'|}=\frac{-5-5}{\sqrt{\pi^{2}+2}}=-\frac{10}{\sqrt{\pi^{2}+2}}\ \text{degrees Celsius per meter}.$$

(b) The rate with respect to time is
$$\frac{dT}{dt}=\nabla T\cdot\mathbf{r}'=-5-5=-10\ \text{degrees Celsius per second}.$$
Equivalently, multiply the answer to (a) by the speed $|\mathbf{r}'(1)|=\sqrt{\pi^{2}+2}$, which gives $-10$ again.
