---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q351"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 51
question_label: "7.5 Exercise 51"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q351.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 420)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The Law of Mass Action in chemistry results in the differential equation

$$\frac{dx}{dt} = k(a-x)(b-x), \qquad k>0, \quad a>0, \quad b>0$$

where $x$ is the amount of a substance at time $t$ resulting from the reaction of two others. Assume that $x=0$ when $t=0$.

(a) Solve this differential equation in the case $b>a$.

(b) Show that $x \to a$ as $t \to \infty$ (if $b>a$).

(c) Suppose that $a=2$ and $b=4$, and that 1 gram of the substance is formed in 20 minutes. How much will be present in 1 hour?

(d) Solve the differential equation if $a=b$.

## Hint

Separate and use $\frac{1}{(a-x)(b-x)} = \frac{1}{b-a}\left(\frac{1}{a-x}-\frac{1}{b-x}\right)$; in (c) determine $k$ from $x(20)=1$.

## Solution

(a) Separate the variables:

$$\frac{dx}{(a-x)(b-x)} = k\,dt.$$

Since $\frac{1}{(a-x)(b-x)} = \frac{1}{b-a}\left(\frac{1}{a-x} - \frac{1}{b-x}\right)$,

$$\frac{1}{b-a}\left(-\ln|a-x| + \ln|b-x|\right) = kt + C.$$

With $x(0)=0$ we get $C = \frac{1}{b-a}\ln\frac{b}{a}$, hence

$$\ln\frac{b-x}{a-x} = (b-a)kt + \ln\frac{b}{a}, \qquad \frac{b-x}{a-x} = \frac{b}{a}e^{(b-a)kt}.$$

Solving for $x$ (write $E = e^{(b-a)kt}$):

$$b-x = \frac{b}{a}E(a-x) \;\Rightarrow\; x\left(\frac{b}{a}E-1\right) = b(E-1),$$

$$x = \frac{ab(E-1)}{bE-a}.$$

(b) Divide numerator and denominator by $E$:

$$x = \frac{ab\left(1-\frac{1}{E}\right)}{b-\frac{a}{E}} \;\to\; \frac{ab}{b} = a \qquad (t\to\infty).$$

(c) For $a=2$, $b=4$: $x = \frac{4(E-1)}{2E-1}$ with $E = e^{2kt}$. From $x(20)=1$:

$$4(E-1) = 2E-1 \;\Rightarrow\; 2E = 3 \;\Rightarrow\; e^{40k} = \frac{3}{2}, \qquad k = \frac{1}{40}\ln\frac{3}{2}.$$

At $t=60$: $E = e^{120k} = \left(\frac{3}{2}\right)^3 = \frac{27}{8}$, so

$$x(60) = \frac{4\left(\frac{27}{8}-1\right)}{2\cdot\frac{27}{8}-1} = \frac{4\cdot\frac{19}{8}}{\frac{46}{8}} = \frac{38}{23} \approx 1.65.$$

About $1.65$ grams will be present.

(d) If $a=b$: $\frac{dx}{dt} = k(a-x)^2$, so

$$\frac{1}{a-x} = kt + C, \qquad C = \frac{1}{a},$$

$$x = a - \frac{a}{1+akt} = \frac{a^2kt}{1+akt}.$$

$$\boxed{x = \frac{ab(E-1)}{bE-a}, \; E = e^{(b-a)kt}; \quad x(60) = \frac{38}{23}; \quad x = \frac{a^2kt}{1+akt} \text{ if } a=b}$$
