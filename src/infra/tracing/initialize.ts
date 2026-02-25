import { diag, DiagConsoleLogger, DiagLogLevel } from '@opentelemetry/api';

import { NodeSDK } from '@opentelemetry/sdk-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { CompressionAlgorithm } from '@opentelemetry/otlp-exporter-base';
import { KnexInstrumentation } from '@opentelemetry/instrumentation-knex';
import { HttpInstrumentation } from '@opentelemetry/instrumentation-http';

diag.setLogger(new DiagConsoleLogger(), DiagLogLevel.ERROR);

const sdk = new NodeSDK({
  serviceName: 'node-tracing-example',
  instrumentations: [new KnexInstrumentation(), new HttpInstrumentation()],
  traceExporter: new OTLPTraceExporter({
    url: 'http://localhost:4318/v1/traces',
    compression: CompressionAlgorithm.GZIP,
  }),
});

process.on('SIGTERM', async () => {
  await sdk.shutdown();
});

export const initializeTracing = () => {
  sdk.start();
};
