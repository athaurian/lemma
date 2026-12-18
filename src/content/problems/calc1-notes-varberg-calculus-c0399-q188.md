---
id: "calc1-notes-varberg-calculus-c0399-q188"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.8"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-8"
question_number: 21
question_label: "21"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 424)"
rubric_files: []
has_diagram: false
---

## Problem

(Improved Euler Method) Consider the change $\Delta y$ in the solution of $y^{\prime} = f(x,y)$ between $x_0$ and $x_1$. One approximation is obtained from Euler's Method: $\frac{\Delta y}{\Delta x} = \frac{y(x_1)-y_0}{h}\approx \frac{\tilde y_1-y_0}{h} = f(x_0,y_0)$ (here we have used $\tilde y_1$ to indicate Euler's approximation to the solution at $x_1$). Another approximation is obtained by finding an approximation to the slope of the solution at $x_1$: $\frac{\Delta y}{\Delta x} = \frac{y(x_1)-y_0}{h}\approx f(x_1,y_1)\approx f(x_1,\tilde y_1)$. (a) Average these two solutions to get a single approximation for $\Delta y/\Delta x$. (b) Solve for $y_1 = y(x_1)$ to obtain $y_1 = y_0+\frac{h}{2}[f(x_0,y_0)+f(x_1,\tilde y_1)]$. (c) This is the first step in the Improved Euler Method. Additional steps follow the same pattern. Fill in the blanks for the following three-step algorithm that yields the Improved Euler Method: 1. Set $x_n =$ _____. 2. Set $\tilde y_n =$ _____. 3. Set $y_n =$ _____.

## Hint

Average the two slope estimates and solve for $y_1$.

## Solution

(a) $\frac{\Delta y}{\Delta x}\approx \boxed{\frac{f(x_0,y_0)+f(x_1,\tilde y_1)}{2}}$. (b) With $\Delta y = y_1-y_0$ and $\Delta x = h$: $y_1 = \boxed{y_0+\frac{h}{2}\left[f(x_0,y_0)+f(x_1,\tilde y_1)\right]}$. (c) 1. $x_n = \boxed{x_{n-1}+h}$ 2. $\tilde y_n = \boxed{y_{n-1}+h f(x_{n-1},y_{n-1})}$ 3. $y_n = \boxed{y_{n-1}+\frac{h}{2}\left[f(x_{n-1},y_{n-1})+f(x_n,\tilde y_n)\right]}$.
