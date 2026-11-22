import { Input, Output } from '@julusian/midi/lazy'

let _input: Input | undefined = undefined
let _output: Output | undefined = undefined

export function getInputs(): string[] {
	const inputs: string[] = []
	try {
		_input ??= new Input() // Lazy load
		const portCount = _input.getPortCount()
		for (let i = 0; i < portCount; i++) {
			let counter = 0
			const portName = _input.getPortName(i)
			let numberedPortName = portName
			while (inputs.includes(numberedPortName)) {
				counter++
				numberedPortName = `${portName} ${counter}`
			}
			inputs.push(numberedPortName)
		}
	} catch (e: any) {
		inputs.push('EXCEPTION: ' + e.toString())
	}
	return inputs
}

export function getOutputs(): string[] {
	const outputs: string[] = []
	try {
		_output ??= new Output() // Lazy load
		const portCount = _output.getPortCount()
		for (let i = 0; i < portCount; i++) {
			let counter = 0
			const portName = _output.getPortName(i)
			let numberedPortName = portName
			while (outputs.includes(numberedPortName)) {
				counter++
				numberedPortName = `${portName} ${counter}`
			}
			outputs.push(numberedPortName)
		}
	} catch (e: any) {
		outputs.push('EXCEPTION: ' + e.toString())
	}
	return outputs
}
