---
id: "calc1-notes-varberg-calculus-c0399-q168"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.7"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-7"
question_number: 23
question_label: "23"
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
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)"
rubric_files: []
has_diagram: false
---

## Problem

A tank of capacity 100 gallons is initially full of pure alcohol. The flow rate of the drain pipe is 5 gallons per minute; the flow rate of the filler pipe can be adjusted to $c$ gallons per minute. An unlimited amount of 25% alcohol solution can be brought in through the filler pipe. Our goal is to reduce the amount of alcohol in the tank so that it will contain 100 gallons of 50% solution. Let $T$ be the number of minutes required to accomplish the desired change. (a) Evaluate $T$ if $c=5$ and both pipes are opened. (b) Evaluate $T$ if $c=5$ and we first drain away a sufficient amount of the pure alcohol and then close the drain and open the filler pipe. (c) For what values of $c$ (if any) would strategy (b) give a faster time than (a)? (d) Suppose that $c=4$. Determine the equation for $T$ if we initially open both pipes and then close the drain.

## Hint

With $A$ the alcohol and $V$ the volume, $\frac{dA}{dt} = 0.25c-\frac{5A}{V}$ and $\frac{dV}{dt} = c-5$.

## Solution

(a) For $c=5$, $V=100$ stays fixed and $\frac{dA}{dt} = 1.25-\frac{A}{20}$, so $A = 25+75e^{-T/20}$. Setting $A=50$ gives $e^{-T/20} = 1/3$ and $T = \boxed{20\ln 3}\approx 21.97$ min. (b) Drain pure alcohol down to $v$ gallons, then fill to 100 gallons with 25% solution: the final alcohol is $v+0.25(100-v) = 25+0.75v$. This equals 50 when $v = 100/3$. The drain time is $\frac{100-100/3}{5} = \frac{40}{3}$ min and the filling time is $\frac{200/3}{5} = \frac{40}{3}$ min, so $T = \boxed{\frac{80}{3}}\approx 26.7$ min. (c) Strategy (b) takes $T_b = \frac{200}{3}\left(\frac{1}{5}+\frac{1}{c}\right)$ min, which is less than $20\ln 3$ exactly when $c>\boxed{\frac{200}{3}\big/\left(20\ln 3-\frac{40}{3}\right)}\approx 7.72$. (d) With $c=4$, while both pipes are open $V = 100-\tau$ and $A$ satisfies $\frac{dA}{d\tau} = 1-\frac{5A}{100-\tau}$ for $\tau$ minutes. Closing the drain at time $\tau$ leaves $V = 100-\tau$, and afterwards $V$ grows at 4 gal/min while $A$ grows by 1 per minute. $T$ is the time when $V$ is again 100 and $A=50$, which must be solved numerically.
