import { Body, Controller, Delete, Get, Inject, Param, Post, Query } from '@nestjs/common';
import { ProductsService } from '@modules/products/services';
import { MetricsService } from '@modules/metrics/services';
import { ProductCreateDto, ProductListQueryDto } from '@modules/products/dto';
import { SendMessageCommand, SQSClient } from '@aws-sdk/client-sqs';
import { ProductInterface } from '@modules/products/types';
import { ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';

@Controller('products')
export class ProductsController {
  @Inject()
  private readonly productsService: ProductsService;

  @Inject()
  private readonly metricsService: MetricsService;

  @Inject('SQS_CLIENT')
  private readonly sqsClient: SQSClient;

  @Inject('SQS_QUEUE_URL')
  private readonly queueUrl: string;

  @ApiOperation({ summary: 'Get a list of products' })
  @ApiResponse({ status: 200, description: 'List of products' })
  @Get()
  public index(@Query() query: ProductListQueryDto): Promise<ProductInterface[]> {
    const { page, perPage } = query;

    return this.productsService.all({
      page: page || 0,
      perPage: perPage || 10,
    });
  }

  @ApiOperation({ summary: 'Create a product' })
  @ApiResponse({ status: 201, description: 'Product created' })
  @Post()
  public async create(@Body() body: ProductCreateDto): Promise<ProductInterface> {
    const createdItem = await this.productsService.create(body);

    await this.sqsClient.send(new SendMessageCommand({
      QueueUrl: this.queueUrl,
      MessageBody: JSON.stringify({ event: 'product_created', data: body }),
    }));

    this.metricsService.incrementCreatedProducts();

    return createdItem;
  }

  @ApiOperation({ summary: 'Delete a product' })
  @ApiResponse({ status: 200, description: 'Product deleted' })
  @ApiParam({ name: 'id', description: 'Product ID' })
  @Delete(':id')
  public async delete(@Param('id') id: string): Promise<ProductInterface | null> {
    const deletedItem = this.productsService.one(id);

    if (!deletedItem) {
      throw new Error('Item not found');
    }

    await this.productsService.delete(id)

    await this.sqsClient.send(new SendMessageCommand({
      QueueUrl: this.queueUrl,
      MessageBody: JSON.stringify({ event: 'product_deleted', data: { id } }),
    }));

    this.metricsService.incrementDeletedProducts();

    return deletedItem;
  }
}
