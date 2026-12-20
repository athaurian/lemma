---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q223
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 23
question_label: '23'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q223.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

23. A tank of capacity 100 gallons is initially full of pure alcohol. The flow rate of the drain pipe is 5 gallons per minute; the flow rate of the filler pipe can be adjusted to $c$ gallons per minute. An unlimited amount of 25% alcohol solution can be brought in through the filler pipe. Our goal is to reduce the amount of alcohol in the tank so that it will contain 100 gallons of 50% solution. Let $T$ be the number of minutes required to accomplish the desired change.

(a) Evaluate $T$ if $c = 5$ and both pipes are opened.

(b) Evaluate $T$ if $c = 5$ and we first drain away a sufficient amount of the pure alcohol and then close the drain and open the filler pipe.

(c) For what values of $c$ (if any) would strategy (b) give a faster time than (a)?

(d) Suppose that $c = 4$. Determine the equation for $T$ if we initially open both pipes and then close the drain.

## Hint

Track $A(t)$, the gallons of alcohol. Each part is a first-order linear balance $A' = (\text{alcohol in}) - (\text{alcohol out})$, with $A = 50$ when the tank contains 100 gallons.

## Solution

Let $A(t)$ be the gallons of alcohol in the tank. In every part the target is $A = 50$ (half of 100 gallons).

**(a)** With $c = 5$ the volume stays at 100 gallons. Alcohol enters at $0.25 \cdot 5 = 1.25$ gallons per minute and leaves at $5A/100 = A/20$:

$$A' = \frac{5}{4} - \frac{A}{20}, \qquad A(0) = 100.$$

With equilibrium $A = 25$, the solution is $A(t) = 25 + 75e^{-t/20}$. Setting $A = 50$ gives $e^{-t/20} = 1/3$, and

$$T = 20\ln 3 \approx 21.97 \text{ minutes}.$$

**(b)** Draining pure alcohol changes the volume but not the concentration. Drain until the tank contains $X$ gallons, then fill at 5 gallons per minute with 25% alcohol. While filling, $A$ increases by one quarter of the volume added, which gives at the end

$$A = X + \frac{1}{4}(100 - X) = 25 + \frac{3}{4}X.$$

The target $A = 50$ gives $X = 100/3$. Draining $100 - 100/3 = 200/3$ gallons at 5 gallons per minute takes $40/3$ minutes, and filling the same amount at 5 gallons per minute takes another $40/3$ minutes, so

$$T = \frac{80}{3} \approx 26.67 \text{ minutes}.$$

**(c)** With filler rate $c$, strategy (b) still requires $X = 100/3$, and

$$T_b(c) = \frac{200/3}{5} + \frac{200/3}{c} = \frac{40}{3} + \frac{200}{3c}.$$

Comparing with $T_a = 20\ln 3$ from part (a), $T_b(c) < T_a$ exactly when

$$c > \frac{200}{60\ln 3 - 40} \approx 7.72 \text{ gallons per minute}.$$

**(d)** With $c = 4$ the tank loses 1 gallon per minute while both pipes are open, so $V = 100 - t$ and

$$A' = 1 - \frac{5A}{100 - t}, \qquad A(0) = 100.$$

Multiplying by the integrating factor $(100 - t)^{-5}$ gives $\frac{d}{dt}\left(A(100 - t)^{-5}\right) = (100 - t)^{-5}$, and

$$A = \frac{100 - t}{4} + C(100 - t)^{5}.$$

The initial condition gives $100 = 25 + C \cdot 10^{10}$, which means $C = \frac{75}{10^{10}}$. When the drain is closed at time $t_1$, with $V_1 = 100 - t_1$ and $A_1 = A(t_1)$, only the filler runs, adding 1 gallon of alcohol per minute. The tank returns to 100 gallons after another $t_1/4$ minutes, and reaching $A = 50$ requires

$$A_1 + \frac{t_1}{4} = 50 \quad\Rightarrow\quad \frac{V_1}{4} + \frac{75\,V_1^{5}}{10^{10}} + \frac{100 - V_1}{4} = 50,$$

so $V_1^{5} = \frac{10^{10}}{3}$ and $V_1 = \frac{100}{3^{1/5}}$. Therefore

$$T = t_1 + \frac{t_1}{4} = \frac{5}{4}\left(100 - \frac{100}{3^{1/5}}\right) \approx 24.66 \text{ minutes}.$$
