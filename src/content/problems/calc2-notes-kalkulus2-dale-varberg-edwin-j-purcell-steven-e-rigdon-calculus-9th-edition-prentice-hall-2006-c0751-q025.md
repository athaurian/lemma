---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q025"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 25
question_label: "14.3 Exercise 25"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that an object of mass $m$ is moved along a smooth curve $C$ described by
$$\mathbf{r} = \mathbf{r}(t) = x(t)\mathbf{i} + y(t)\mathbf{j} + z(t)\mathbf{k}, \qquad a \le t \le b$$
while subject only to the continuous force $\mathbf{F}$. Show that the work done is equal to the change in the kinetic energy of the object; that is, show that
$$\int_C \mathbf{F}\cdot d\mathbf{r} = \frac{m}{2}\left[\|\mathbf{r}'(b)\|^2 - \|\mathbf{r}'(a)\|^2\right]$$
Hint: $\mathbf{F}(\mathbf{r}(t)) = m\mathbf{r}''(t)$.

## Hint

Write the line integral as an ordinary integral in $t$ and recognize $\mathbf{r}''\cdot\mathbf{r}'$ as half the derivative of $\|\mathbf{r}'\|^2$.

## Solution

By Newton's second law, $\mathbf{F}(\mathbf{r}(t)) = m\mathbf{r}''(t)$. Then
$$\int_C \mathbf{F}\cdot d\mathbf{r} = \int_a^b \mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt = m\int_a^b \mathbf{r}''(t)\cdot\mathbf{r}'(t)\,dt.$$
Since
$$\frac{d}{dt}\|\mathbf{r}'(t)\|^2 = 2\mathbf{r}''(t)\cdot\mathbf{r}'(t),$$
we get
$$\int_C \mathbf{F}\cdot d\mathbf{r} = \frac{m}{2}\int_a^b \frac{d}{dt}\|\mathbf{r}'(t)\|^2\,dt = \frac{m}{2}\left[\|\mathbf{r}'(b)\|^2 - \|\mathbf{r}'(a)\|^2\right],$$
which is the change in kinetic energy.
