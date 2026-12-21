---
title: STM32 GPIO Button Control
description: "A button-controlled LED exercise on the STM32 NUCLEO-G474RE: pressing B1 sets onboard LD2, and releasing it resets the LED."
technologies:
  - STM32
  - Embedded C
  - STM32 HAL
  - STM32CubeIDE
  - STM32CubeMX
  - GPIO
repository: https://github.com/Labhansh-08/STM32_GPIO_Button_Control
featured: true
order: 0
---

## Project overview

This project uses the onboard user button to control the onboard green LED on an STM32 NUCLEO-G474RE development board. It demonstrates basic GPIO input and output handling with the STM32 Hardware Abstraction Layer (HAL).

## Objective

Configure the user button as a GPIO input and the LED as a GPIO output, then use the button state to set or reset the LED.

## Hardware and software requirements

### Hardware

- STM32 NUCLEO-G474RE development board
- Onboard B1 user button on PC13
- Onboard LD2 green LED on PA5

### Software and tools

- Embedded C
- STM32 HAL
- STM32CubeMX for peripheral configuration
- STM32CubeIDE for project development

## Implementation details

The project defines `BUTTON_Pin` as GPIO pin 13 on GPIOC and `LED_Pin` as GPIO pin 5 on GPIOA. `MX_GPIO_Init()` configures the button as an input with no pull resistor and the LED as a low-speed push-pull output with no pull resistor. The output is initialized low.

The main loop polls the button and writes the corresponding state to the LED:

```c
if (HAL_GPIO_ReadPin(BUTTON_GPIO_Port, BUTTON_Pin) == GPIO_PIN_SET) {
    HAL_GPIO_WritePin(LED_GPIO_Port, LED_Pin, GPIO_PIN_SET);
} else {
    HAL_GPIO_WritePin(LED_GPIO_Port, LED_Pin, GPIO_PIN_RESET);
}
```

## Working principle

The firmware continuously reads the B1 input on PC13. When the input reads `GPIO_PIN_SET`, it writes `GPIO_PIN_SET` to the LD2 output on PA5; otherwise, it writes `GPIO_PIN_RESET`.

## Potential future improvements

Software debouncing could be added to filter rapid transitions from the physical button. This is a potential extension; the current implementation polls the input without debounce logic.
