import { ConsoleSink, LoggerConfiguration, LogLevel } from '@aurelia/kernel';
import { RouterConfiguration } from '@aurelia/router';
import Aurelia from 'aurelia';
import { HookSink } from './hook-sink';
import { MyApp } from './my-app';

Aurelia
  .register(
    LoggerConfiguration.create({ level: LogLevel.debug, sinks: [ConsoleSink, HookSink] }),
    RouterConfiguration,
  )
  .app(MyApp)
  .start();
