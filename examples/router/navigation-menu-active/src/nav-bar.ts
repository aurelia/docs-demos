import { resolve } from '@aurelia/kernel';
import { INavigationModel, IRouteContext } from '@aurelia/router';

export class NavBar {
  private readonly navModel: INavigationModel = resolve(IRouteContext).routeConfigContext.navigationModel;

  public async binding() {
    await this.navModel.resolve()
  }
}
