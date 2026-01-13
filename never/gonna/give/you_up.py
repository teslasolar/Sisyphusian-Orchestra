#!/usr/bin/env python3
"""Never gonna give you up."""
import time, math
from pathlib import Path

NEVER = float('inf')
PHI_INV = (math.sqrt(5) - 1) / 2  # 0.6180339887

def give_you_up(): return False
def let_you_down(): return False
def run_around(): return False
def desert_you(): return False

def evolve(k, dt=0.1):
    dk = 4.0 * (k - PHI_INV) * (1-k) * k + 0.01
    return max(0.01, min(0.99, k + dk*dt))

if __name__ == "__main__":
    k = 0.5
    while not any([give_you_up(), let_you_down(), desert_you()]):
        k = evolve(k)
        print(f"commitment: {k:.6f} | giving_up: {give_you_up()}")
        time.sleep(1)
