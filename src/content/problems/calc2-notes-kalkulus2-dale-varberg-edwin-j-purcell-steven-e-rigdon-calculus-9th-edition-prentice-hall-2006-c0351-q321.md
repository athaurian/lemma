---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q321
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.7'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps67
question_number: 21
question_label: '21'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 373 / book p. 364)
has_diagram: false
---

## Problem

21. (Improved Euler Method) Consider the change $\Delta y$ in the solution between $x_0$ and $x_1$. One approximation is obtained from Euler's Method: $\frac{\Delta y}{\Delta x} = \frac{y(x_1)-y_0}{h} \approx \frac{\hat{y}_1-y_0}{h} = f(x_0,y_0)$. (Here we have used $\hat{y}_1$ to indicate Euler's approximation to the solution at $x_1$.) Another approximation is obtained by finding an approximation to the slope of the solution at $x_1$: $\frac{\Delta y}{\Delta x} = \frac{y(x_1)-y_0}{h} \approx f(x_1,y_1) \approx f(x_1,\hat{y}_1)$.

(a) Average these two solutions to get a single approximation for $\Delta y/\Delta x$.

(b) Solve for $y_1 = y(x_1)$ to obtain
$$y_1 = y_0+\frac{h}{2}\left[f(x_0,y_0)+f(x_1,\hat{y}_1)\right]$$

(c) This is the first step in the Improved Euler Method. Additional steps follow the same pattern. Fill in the blanks for the following three-step algorithm that yields the Improved Euler Method:

1. Set $x_n =$ _____

2. Set $\hat{y}_n =$ _____

3. Set $y_n =$ _____

## Hint

Average the two slope estimates, then multiply by $\Delta x = h$ and solve for $y_1$.

## Solution

(a) Averaging the two estimates of the slope,
$$\frac{\Delta y}{\Delta x} \approx \frac{f(x_0,y_0)+f(x_1,\hat{y}_1)}{2}.$$

(b) Since $\Delta y = y_1-y_0$ and $\Delta x = h$,
$$y_1-y_0 = \frac{h}{2}\left[f(x_0,y_0)+f(x_1,\hat{y}_1)\right],$$
that is,
$$y_1 = y_0+\frac{h}{2}\left[f(x_0,y_0)+f(x_1,\hat{y}_1)\right].$$

(c) Repeating the same step from $(x_{n-1},y_{n-1})$ gives the algorithm:

1. Set $x_n = \boxed{x_{n-1}+h}$
2. Set $\hat{y}_n = \boxed{y_{n-1}+h\,f(x_{n-1},y_{n-1})}$
3. Set $y_n = \boxed{y_{n-1}+\frac{h}{2}\left[f(x_{n-1},y_{n-1})+f(x_n,\hat{y}_n)\right]}$
