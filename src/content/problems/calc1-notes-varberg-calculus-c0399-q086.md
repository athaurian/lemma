---
id: "calc1-notes-varberg-calculus-c0399-q086"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.5"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-5"
question_number: 51
question_label: "51"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q086.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 407)"
rubric_files: []
has_diagram: false
---

## Problem

The Law of Mass Action in chemistry results in the differential equation $\frac{dx}{dt} = k(a-x)(b-x)$, $k>0$, $a>0$, $b>0$, where $x$ is the amount of a substance at time $t$ resulting from the reaction of two others. Assume that $x=0$ when $t=0$. (a) Solve this differential equation in the case $b>a$. (b) Show that $x\to a$ as $t\to\infty$ (if $b>a$). (c) Suppose that $a=2$ and $b=4$, and that 1 gram of the substance is formed in 20 minutes. How much will be present in 1 hour? (d) Solve the differential equation if $a=b$.

## Hint

Separate: $\frac{dx}{(a-x)(b-x)} = k\,dt$ with $\frac{1}{(a-x)(b-x)} = \frac{1}{b-a}\left(\frac{1}{a-x}-\frac{1}{b-x}\right)$.

## Solution

(a) Integrating, $\frac{1}{b-a}\ln\left|\frac{b-x}{a-x}\right| = kt+C$. With $x(0)=0$: $\frac{b-x}{a-x} = \frac{b}{a}e^{(b-a)kt}$, so $x = \boxed{\frac{ab\left(1-e^{-(b-a)kt}\right)}{b-ae^{-(b-a)kt}}}$. (b) As $t\to\infty$, $e^{-(b-a)kt}\to 0$ and $x\to\frac{ab}{b} = \boxed{a}$. (c) With $a=2$, $b=4$, $x(20)=1$: $1 = \frac{8(1-E)}{4-2E}$ where $E = e^{-40k}$, so $4-2E = 8-8E$, $E = 2/3$, $e^{-40k} = 2/3$. At $t=60$, $e^{-120k} = (2/3)^3 = 8/27$ and $x = \frac{8(1-8/27)}{4-2(8/27)} = \boxed{\frac{38}{23}}\approx 1.65$ grams. (d) If $a=b$: $\frac{dx}{(a-x)^2} = k\,dt$, so $\frac{1}{a-x} = kt+\frac{1}{a}$ and $x = \boxed{\frac{a^2kt}{1+akt}}$.
